import React, { useEffect, useState } from 'react'
import './Home.css'
import { todoSrv } from '../../services/featherServices'
import Todoform from '../TodoForm/todoform';
import Todolist from '../TodoList/todolist';
const Home = (props) => {
    const [todolist, setTodolist] = useState([]);
    const readTodos = () => {
        todoSrv.find({ query: { $limit: 10000 } }).then((res) => {
            setTodolist(res.data);

        })
    }

    const updateTodo = (text, id) => {

        todoSrv.patch(id, { text: text }).then(res => {
            readTodos();
        })


    }

    const deleteTodo = id => {
        todoSrv.remove(id).then(res => {
            readTodos();
        })
    }
    useEffect(() => {
        todoSrv.find({ query: { $limit: 10000 } }).then((res) => {
            setTodolist(res.data);

        });
    }, [])
    return (


        <div className="row">
            <div className="col-sm-4"></div>
            <div className="col-sm-4">
                <center>
                    <div className="box-primary">
                        <Todoform todolist={todolist} readTodos={readTodos} />
                        <br />
                        <br />
                        <Todolist todolist={todolist} readTodos={readTodos} updateTodo={updateTodo} deleteTodo={deleteTodo}/>
                    </div>
                </center>

            </div>
            <div className="col-sm-4"></div>
        </div>
    )
}

export default Home
