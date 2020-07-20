import React, { useEffect, useState, Fragment } from "react";
import "./todos.css";
import { todoSrv } from "../../services/featherServices";
import NewTodo from "./new-todo";
import TodoItem from "./todo-item";

const Todos = props => {
  const [todos, setTodos] = useState([]);

  const refreshTodos = () => {
    todoSrv.find({ query: { $limit: 10000 } }).then(res => {
      setTodos(res.data);
    });
  };

  /* Get all the todos on component load */
  useEffect(() => {
    refreshTodos();
  }, []);

  const updateTodoText = async (id, text) => {
    try {
      await todoSrv.patch(id, { text });
      window.toaster.success("Todo was updated");
      await refreshTodos();
    } catch (err) {
      window.toaster.failure(err.message);
    }
  };

  const completeTodo = async (id, completed) => {
    try {
      await todoSrv.patch(id, { completed });
      window.toaster.success("Todo completed");
      await refreshTodos();
    } catch (err) {
      window.toaster.failure(err.message);
    }
  };

  const deleteTodo = async id => {
    try {
      await todoSrv.remove(id);
      window.toaster.success("Todo was deleted");
      await refreshTodos();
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
