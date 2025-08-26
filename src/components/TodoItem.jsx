import React, { useState } from 'react';
import { useTodos } from '../contexts';
import { motion } from 'framer-motion';

function TodoItem({ todo }) {
    const [isTodoEditable, setIsTodoEditable] = useState(false);
    const [todoMsg, setTodoMsg] = useState(todo.todo);
    const { updatedTodo, deleteTodo, toggleComplete } = useTodos();

    const editTodo = () => {
        updatedTodo(todo.id, { todo: todoMsg });
        setIsTodoEditable(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center justify-between px-4 py-2 rounded-lg shadow-md border border-white/20 
        ${todo.completed ? 'bg-green-500/20' : 'bg-purple-500/20'}`}
        >
            <input
                type="checkbox"
                className="w-5 h-5 cursor-pointer accent-purple-400"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
            />

            <input
                type="text"
                className={`flex-1 text-lg bg-transparent outline-none rounded-md 
          ${isTodoEditable ? 'border border-white/30 px-2' : 'border-transparent'}
          ${todo.completed ? 'line-through text-white/50' : 'text-white'}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />

            <button
                className="w-8 h-8 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 transition"
                onClick={() => {
                    if (todo.completed) return;
                    if (isTodoEditable) {
                        editTodo();
                    } else {
                        setIsTodoEditable((prev) => !prev);
                    }
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? '💾' : '✏️'}
            </button>

            <button
                className="w-8 h-8 rounded-full border border-white/30 bg-white/10 hover:bg-red-500/30 transition"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </motion.div>
    );
}

export default TodoItem;
