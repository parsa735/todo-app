import React, { useEffect, useState, Fragment } from "react";
import "./todos.css";
import { todoSrv } from "../../services/featherServices";
import Todoform from "./form";
import Todolist from "./list";



const Todos = props => {
  const [todolist, setTodolist] = useState([]);

  /* Get all the todos on component load */
  useEffect(() => {
    todoSrv.find({ query: { $limit: 10000 } }).then(res => {
      setTodolist(res.data);
    });
  }, []);

  const refreshTodos = () => {
    todoSrv.find({ query: { $limit: 10000 } }).then(res => {
      setTodolist(res.data);
    });
  };

  const updateTodoText = (text, id) => {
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
        {todolist.map((item, key) => {
          return (
            <li className="todo-item" key={key}>
              <input
                type="text"
                id={item._id.substr(15, 25)}
                value={item.text}
                className={`${item.completed ? "todo-done" : ""}`}
                onChange={e => {
                  props.updateTodoText(e.target.value, item._id);
                }}
              />
              <button onClick={_ => deleteTodo(item._id)}>
                <i className="fa fa-trash"></i>
              </button>
              <button onClick={_ => completeTodo(item._id, !item.completed)}>
                <i className="fa fa-check-circle"></i>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default Todos;
