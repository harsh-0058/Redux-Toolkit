import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, toggleTodo } from '../features/todo/todoslice'
function Todo() {
    const [input, setInput] = useState("");
    const todos = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (input.trim() === "") return;
        dispatch(addTodo(input));
        setInput("");
    };
    return (
        <div>
            <input type='text' value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter Todo..' className='input'/>
            <input type='button' value='Add' onClick={handleAdd} className='btn1'/>
            <br/><br/>
            {/* <ul> */}
                {todos.map((todo) => (
                    <li key={todo.id}>

                        <span
                            onClick={() => dispatch(toggleTodo(todo.id))}
                            style={{
                                textDecoration: todo.completed
                                    ? "line-through"
                                    : "none",
                                cursor: "pointer",
                            }}
                        >
                            {todo.text}
                        </span>
                        <input type='button' value='Delete' className='btn2'
                            onClick={() => dispatch(deleteTodo(todo.id))}
                            style={{ marginLeft: "10px" }}
                        />

                    </li>
                ))}
            {/* </ul> */}
        </div>
    )
}

export default Todo