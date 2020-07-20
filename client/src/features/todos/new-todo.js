import React, { useState, Fragment } from "react";
import { todoSrv } from "../../services/featherServices";
import "./new-todo.css";

const Todoform = props => {
  const [todo, setTodo] = useState({ text: "", completed: false });
  const updateTodoState = (key, value) =>
    setTodo(p => ({ ...p, [key]: value }));

  const createTodo = async () => {
    try {
      await todoSrv.create(todo);
      window.toaster.success("Todo was created")
      updateTodoState("text", "");
      await props.refreshTodos();

    } catch (err) {
      window.toaster.failure(err.message)
    }
  }

  return (
    <Fragment>
      <div className="input-plus">
        <input
          type="text"
          placeholder="Enter text"
          value={todo.text}
          className="form-control"
          onChange={event => updateTodoState("text", event.target.value)}
        />
        <i className="fa fa-plus-circle" onClick={createTodo}></i>
      </div>
    </Fragment>
  );
};

export default Todoform;
