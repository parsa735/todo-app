import React, { useState, Fragment } from "react";
import "./todolist.css";
const Todolist = props => {
  return (
    <div>
      <ol>
        {props.todolist.map((item, key) => {
          return (
            <Fragment>
              <li key={key}>
                <i
                  className="fa fa-angle-up"
                  id="detail-btn"
                  onClick={() => {
                    setDetail(!detail);
                    showDetails();
                  }}
                ></i>
                <input
                  type="text"
                  id={item._id.substr(15, 25)}
                  value={item.text}
                  onChange={e => {
                    props.updateTodo(e.target.value, item._id);
                  }}
                />
                <i
                  className="fa fa-trash"
                  onClick={() => {
                    props.deleteTodo(item._id);
                  }}
                ></i>
                <Compeleted item={item} completeTodo={props.completeTodo} />
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
};

const Compeleted = props => {
  if (props.item.completed) {
    return <span>completed!</span>;
  } else {
    return (
      <i
        className="fa fa-check-circle"
        onClick={() => {
          props.completeTodo(props.item._id, true);
        }}
      ></i>
    );
  }
};

export default Todolist;
