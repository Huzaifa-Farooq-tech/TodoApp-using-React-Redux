import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../features/todos/todoSlice';

const TodoItem = ({ todo }) => {
    const dispatch = useDispatch();

    return (
    <li>
        <div>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
            />

            <span>
                {todo.text}
            </span>
        </div>

        <button onClick={() => dispatch(deleteTodo(todo.id))}>
            Delete
        </button>
    </li>
);      
};

export default TodoItem;
