import React, { useState } from 'react';
import { useTodos } from '../contexts';

function TodoForm() {
    const [todoMsg, setTodoMsg] = useState('');
    const { addTodo } = useTodos();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!todoMsg.trim()) return;
        addTodo({ todo: todoMsg, completed: false });
        setTodoMsg('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-3">
            <input
                type="text"
                placeholder="Enter a task..."
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
            />
            <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
                Add
            </button>
        </form>
    );
}

export default TodoForm;
