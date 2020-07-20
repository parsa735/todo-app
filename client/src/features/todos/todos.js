import React, { useEffect, useState, Fragment } from "react";
import "./todos.css";
import { todoSrv } from "../../services/featherServices";
import Todoform from "./form";
import Todolist from "./list";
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

  const updateTodoText = (id, text) => {
    todoSrv
      .patch(id, { text: text })
      .then(refreshTodos)
      .then(_ => window.toaster.success("Todo was updated"))
      .catch(e => window.toaster.failure(e.message));
  };

  const completeTodo = (id, value) => {
    todoSrv
      .patch(id, { completed: value })
      .then(refreshTodos)
      .then(_ => window.toaster.success("Todo completed"))
      .catch(e => window.toaster.failure(e.message));
  };

  const deleteTodo = id => {
    todoSrv
      .remove(id)
      .then(refreshTodos)
      .then(_ => window.toaster.success("Todo was deleted"))
      .catch(e => window.toaster.failure(e.message));
  };

  return (
    <div>
      <Todoform refreshTodos={refreshTodos} />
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
