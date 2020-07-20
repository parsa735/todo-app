import React, { useState, Fragment } from "react";
import { todoSrv } from "../../services/featherServices";
import "./form.css";

const Todoform = props => {
  const [todo, setTodo] = useState({ text: "", completed: false });
  const updateTodoState = (key, value) =>
    setTodo(p => ({ ...p, [key]: value }));

  const createTodo = () => {
    todoSrv
      .create(todo)
      .then(props.refreshTodos)
      .then(_ => window.toaster.success("Todo was created"))
      .catch(e => window.toaster.failure(e.message));
  };

  return (
    <Fragment>
      <div className="input-plus">
        <input
          type="text"
          placeholder="Enter text"
          className="form-control"
          onChange={event => updateTodoState("text", event.target.value)}
        />
        <i className="fa fa-plus-circle" onClick={createTodo}></i>
      </div>
    </Fragment>
  );
};

export default Todoform;
