import React, { useState } from "react";
import "./todo-item.css";
const TodoItem = props => {
  const [todo, setTodo] = useState({
    text: props.todo.text,
    completed: props.todo.completed
  });

  const updateTodo = (key, value) => setTodo(p => ({ ...p, [key]: value }));

  return (
    <div
      className={`${
        props.todo.completed ? "todo-item--completed" : "todo-item"
      }`}
    >
      <input
        className={`${
          props.todo.completed
            ? "todo-item__complete-btn--completed"
            : "todo-item__complete-btn"
        }`}
        type="checkbox"
        onClick={_ => props.completeTodo(props.todo._id, !props.todo.completed)}
      ></input>
      <input
        type="text"
        value={todo.text}
        className={`${
          props.todo.completed ? "todo-item__input--completed" : ""
        }`}
        onChange={event => updateTodo("text", event.target.value)}
      />
      <button
        className="todo-item__delete-btn"
        onClick={_ => props.deleteTodo(props.todo._id)}
      >
        <i className="fa fa-trash"></i>
      </button>

      <button
        className={`${
          props.todo.completed
            ? "todo-item__update-btn--completed"
            : "todo-item__update-btn"
        }`}
        onClick={_ => props.updateTodoText(props.todo._id, todo.text)}
      >
        <i className="fa fa-pencil"></i>
      </button>
    </div>
  );
};

export default TodoItem;
