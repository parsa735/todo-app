import "../todos/todos.css";
import React, { useEffect, useState } from "react";
import client from "../../../common/client";
import NewTodo from "../create-todo/new-todo";
import TodoItem from "../todo-item/todo-item";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const todosSvc = client.service("todos");

const Todos = props => {
  const [todos, setTodos] = useState([]);
  const [completeds, setCompleteds] = useState([]);
  const refreshTodos = () => {
    todosSvc.find({ query: { $limit: 10000 } }).then(res => {
      setTodos(res.data);
      setCompleteds(res.data.filter(todo => todo.completed === true));
    });
  };

  /* Get all the todos on component load */
  useEffect(() => {
    refreshTodos();
  }, []);

  /* Subscribe to todos CRUD events, created, patched, removed
   * because of this, we won't have to worry about fetching todos again
   * every time after any change to todos.
   */
  useEffect(() => {
    const events = ["created", "patched", "removed"];
    events.forEach(event => {
      todosSvc.on(event, d => {
        refreshTodos();
      });
    });

    return () => {
      events.forEach(event => todosSvc.off(event));
    };
  }, []);

  const updateTodoText = async (id, text) => {
    try {
      await todosSvc.patch(id, { text });
      window.toaster.success("Todo was updated");
    } catch (err) {
      window.toaster.failure(err.message);
    }
  };

  const completeTodo = async (id, completed) => {
    try {
      await todosSvc.patch(id, { completed });
      window.toaster.success("Todo completed");
    } catch (err) {
      window.toaster.failure(err.message);
    }
  };

  const deleteTodo = async id => {
    try {
      await todosSvc.remove(id);
      window.toaster.success("Todo was deleted");
    } catch (err) {
      window.toaster.failure(err.message);
    }
  };

  return (
    <div className="container-grid">
      <div></div>
      <div className="box-primary box-grid">
        <div className="box_primary__header">
          <div className="box-primary__progressbar">
            <CircularProgressbar
              styles={{
                path: {
                  stroke: "#ef4343"
                }
              }}
              value={(100 / todos.length) * completeds.length}
              strokeWidth={10}
            />
          </div>
          <h1 className="box-primary__title">My Tasks</h1>
          <p></p>
          <p className="box-primary__p">
            {completeds.length} of {todos.length} tasks
          </p>
        </div>

        <ol>
          {todos.map(todo => {
            return (
              <li key={todo._id}>
                <TodoItem
                  completeTodo={completeTodo}
                  deleteTodo={deleteTodo}
                  updateTodoText={updateTodoText}
                  todo={todo}
                />
              </li>
            );
          })}
        </ol>
        <NewTodo />
      </div>
      <div></div>
    </div>
  );
};

export default Todos;
