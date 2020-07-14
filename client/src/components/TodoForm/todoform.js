import React, { useState, Fragment } from 'react'
import { todoSrv } from '../../services/featherServices'
import "./todoform.css"
const Todoform = props => {

    const todo = {
        text: useHandleForm(''),
        compeleted: false
    }

    const createTodo = () => {

        todoSrv.create({
            text: todo.text.value
        }).then((res) => {
            // props.setTodolist(prev => [...prev , res])
            props.readTodos();
        })

    }


    return (


        <Fragment>
            <div className="input-plus">
                <input type="text" placeholder="Enter text" className="form-control"  {...todo.text} /><i className="fa fa-plus-circle" onClick={createTodo}></i>
            </div>
            <br />
        </Fragment>






    )
}
const useHandleForm = initialValue => {
    const [value, setValue] = useState(initialValue)

    const handleChange = e => {
        setValue(e.target.value)
    }
    return ({
        value,
        onChange: handleChange
    })
}
export default Todoform
