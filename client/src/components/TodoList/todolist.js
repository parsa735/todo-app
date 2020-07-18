import React, { useState, Fragment } from "react";
import "./todolist.css";
const Todolist = props => {
  const [detail, setDetail] = useState(false);
  const [style, setStyle] = useState("detail-card-none");
  const showDetails = () => {
    detail ? setStyle("detail-card-block") : setStyle("detail-card-none");
  };

  return (
    <div>
      <ol>
        {props.todolist.map((item, key) => {
          return (
            <Fragment>
              <DetailsCard item={item} style={style} />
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

const DetailsCard = props => {
  return (
    <div className={props.style}>
      <p>{props.item.text}</p>
    </div>
  );
};

export default Todolist;
