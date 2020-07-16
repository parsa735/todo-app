import React from 'react'

const Todolist = props => {

    return (
        <div>
            <ol>
                {
                    props.todolist.map((item, key) => {

                        return (
                            <li key={key}>
                                <input type="text" id={item._id.substr(15, 25)} value={item.text} onChange={
                                    (e) => { props.updateTodo(e.target.value, item._id) }} />
                                <i className="fa fa-trash" onClick={() => { props.deleteTodo(item._id) }}></i>
                                <Compeleted item={item} completeTodo={props.completeTodo} />
                            </li>
                        )


                    })
                }

            </ol>
        </div>
    )
}

const Compeleted = (props) => {
    if (props.item.completed) {
        return (
            <span>completed!</span>
        )
    } else {
        return (
            <i className="fa fa-check-circle" onClick={() => { props.completeTodo(props.item._id, true) }}></i>
        )
    }

}


export default Todolist 
