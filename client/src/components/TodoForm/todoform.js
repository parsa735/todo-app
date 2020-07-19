import React, { useState, Fragment } from "react";
import { todoSrv } from "../../services/featherServices";
import "./todoform.css";

const Todoform = props => {
  const [todo, setTodo] = useState({ text: "", completed: false });
  const updateTodoState = (key, value) =>
    setTodo(p => ({ ...p, [key]: value }));

  const createTodo = () => {
    todoSrv
      .create(todo)
      .then(res => {
        // props.setTodolist(prev => [...prev , res])
        props.toasterMessage("todo created!", true, 2500);
        props.readTodos();
      })
      .catch(e => {});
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
