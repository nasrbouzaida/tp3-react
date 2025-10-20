import React, { useState } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  const addTask = () => {
    const txt = task.trim();
    if (txt === '') return;
    setTodos(prev => [
      ...prev,
      { id: Date.now(), text: txt, completed: false }
    ]);
    setTask('');
  };

  const toggleCompletion = (id) => {
    setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const deleteTask = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h3>Todo List</h3>
      <div>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Ajouter une tâche"
        />
        <button onClick={addTask}>Ajouter</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleCompletion(todo.id)}
              className={`text ${todo.completed ? 'completed' : ''}`}
              title="Cliquer pour marquer comme terminé"
            >
              {todo.text}
            </span>
            <div className="todo-actions">
              <button onClick={() => toggleCompletion(todo.id)} className="secondary">
                {todo.completed ? 'Annuler' : 'Terminé'}
              </button>
              <button onClick={() => deleteTask(todo.id)} className="danger">Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}