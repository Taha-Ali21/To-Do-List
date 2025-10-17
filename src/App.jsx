import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Preparar presentació', date: '2025-09-29', completed: false }
  ]);
  const [newTask, setNewTask] = useState('');
  const [newDate, setNewDate] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;
    
    const task = {
      id: Date.now(),
      text: newTask,
      date: newDate,
      completed: false
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
    setNewDate('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">La Meva Llista de Tasques</h1>
        
        <div className="input-group">
          <input
            type="text"
            placeholder="Afegeix una nova tasca..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
          />
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
          <button className="add-btn" onClick={addTask}>
            Afegir
          </button>
        </div>

        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className="task-item">
              <div className="task-info">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />
                <div className="task-text">
                  <p className={task.completed ? 'completed' : ''}>
                    {task.text}
                  </p>
                  {task.date && (
                    <span className="date">
                      Data Límit: {formatDate(task.date)}
                    </span>
                  )}
                </div>
              </div>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;