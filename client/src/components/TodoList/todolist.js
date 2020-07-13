import React from 'react'

const Todolist = props => {
   
    return (
        <div className="col-sm-12">
            <ol>
                {
                    props.todolist.map((item, key) => {
                        return (
                            <li key={key}>
                                <input type="text" id={item._id.substr(15,25)}  value={item.text} onChange={
                                    (e)=> {props.updateTodo(e.target.value , item._id)}} />
                                    <i className="fa fa-trash" onClick={() => {props.deleteTodo(item._id)}}></i>
                            </li>
                        )
                    })
                }

            </ol>
        </div>
    )
}

export default Todolist
