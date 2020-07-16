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
        }).catch(e => { })


    }

    const completeTodo = (id, value) => {
        todoSrv.patch(id, { completed: value }).then(res => {
            readTodos();
        }).catch(e => { })
    }

    const deleteTodo = id => {
        todoSrv.remove(id).then(res => {
            readTodos();
        }).catch(e => { })
    }
    useEffect(() => {
        todoSrv.find({ query: { $limit: 10000 } }).then((res) => {
            setTodolist(res.data);

        });
    }, [])
    return (


        <div className="container-grid">


            <div className="box-primary box-grid">
                <center>
                    <Todoform todolist={todolist} readTodos={readTodos} />
                    <br />
                    <br />
                    <Todolist todolist={todolist}
                        readTodos={readTodos}
                        updateTodo={updateTodo}
                        deleteTodo={deleteTodo}
                        completeTodo={completeTodo} />
                </center>

            </div>


        </div>
    )
}

export default Home
