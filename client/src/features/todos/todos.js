import "./todos.css";
import React, { useEffect, useState, Fragment } from "react";
import client from "../../common/client";
import NewTodo from "./new-todo";
import TodoItem from "./todo-item";

const todosSvc = client.service("todos");

const Todos = props => {
  const [todos, setTodos] = useState([]);

  const refreshTodos = () => {
    todosSvc.find({ query: { $limit: 10000 } }).then(res => {
      setTodos(res.data);
    });
  };

  /* Get all the todos on component load */
  useEffect(() => {
    refreshTodos();
  }, []);

  /* Subscribe to todos CRUD events, created, patched, removed */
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
    <div>
      <NewTodo refreshTodos={refreshTodos} />
      <ol>
        {todos.map(todo => {
          return (
            <TodoItem
              key={todo._id}
              completeTodo={completeTodo}
              deleteTodo={deleteTodo}
              updateTodoText={updateTodoText}
              todo={todo}
            />
          );
        })}
      </ol>
    </div>
  );
};

export default Todos;
