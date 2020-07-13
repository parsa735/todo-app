import React, { useState } from 'react'
import { todoSrv } from '../../services/featherServices'
import "./todoform.css"
const Todoform = props => {

    const todo = {
        text: useHandleForm(''),
        compeleted: false
    }

    const createTodo = async () => {

        await todoSrv.create({
            text: todo.text.value
        }).then((res) => {
            // props.setTodolist(prev => [...prev , res])
            props.readTodos();
        })

    }


    return (
        <div className="row">
            <div className="col-sm-12">

                    <div className="input-plus">
                        <input type="text" placeholder="Enter text" className="form-control"  {...todo.text}/><i className="fa fa-plus-circle" onClick={createTodo}></i>
                    </div>

            </div>
            <br />






        </div>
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
