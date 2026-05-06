import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const FILTERS = [
  { key: 'all',    label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done',   label: 'Completed' },
  { key: 'high',   label: '🔴 High' },
  { key: 'medium', label: '🟡 Medium' },
  { key: 'low',    label: '🟢 Low' },
];

function getToday() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('doit-tasks') || '[]');
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks]       = useState(loadTasks);
  const [text, setText]         = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter]     = useState('all');
  const inputRef                = useRef(null);

  // Persist tasks
  useEffect(() => {
    localStorage.setItem('doit-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const total   = tasks.length;
  const done    = tasks.filter(t => t.done).length;
  const pending = total - done;
  const pct     = total ? Math.round((done / total) * 100) : 0;

  function addTask() {
    const trimmed = text.trim();
    if (!trimmed) { inputRef.current?.focus(); return; }
    setTasks(prev => [
      { id: Date.now(), text: trimmed, priority, done: false },
      ...prev,
    ]);
    setText('');
    inputRef.current?.focus();
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.done));
  }

  function getFiltered() {
    switch (filter) {
      case 'active': return tasks.filter(t => !t.done);
      case 'done':   return tasks.filter(t => t.done);
      case 'high':   return tasks.filter(t => t.priority === 'high');
      case 'medium': return tasks.filter(t => t.priority === 'medium');
      case 'low':    return tasks.filter(t => t.priority === 'low');
      default:       return tasks;
    }
  }

  const filtered = getFiltered();

  return (
    <div className="app-wrapper">
      <div className="noise" aria-hidden="true" />
      <div className="orb" aria-hidden="true" />

      <main className="app">
        {/* Header */}
        <header className="header">
          <div className="header-top">
            <h1 className="brand">DOIT.</h1>
            <span className="date-badge">{getToday()}</span>
          </div>
          <p className="tagline">clarity in every task.</p>
        </header>

        {/* Stats */}
        <section className="stats" aria-label="Task statistics">
          <div className="stat-card">
            <div className="stat-num accent">{total}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-card">
            <div className="stat-num green">{done}</div>
            <div className="stat-label">Done</div>
          </div>
          <div className="stat-card">
            <div className="stat-num muted">{pending}</div>
            <div className="stat-label">Pending</div>
          </div>
        </section>

        {/* Progress */}
        <div className="progress-wrap">
          <div className="progress-header">
            <span className="progress-label">Progress</span>
            <span className="progress-pct">{pct}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Input */}
        <div className="input-area">
          <input
            ref={inputRef}
            className="task-input"
            type="text"
            placeholder="What needs to be done?"
            value={text}
            maxLength={120}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            aria-label="New task"
          />
          <select
            className="priority-select"
            value={priority}
            onChange={e => setPriority(e.target.value)}
            aria-label="Priority"
          >
            <option value="medium">⬤ Medium</option>
            <option value="high">⬤ High</option>
            <option value="low">⬤ Low</option>
          </select>
          <button className="add-btn" onClick={addTask}>
            + Add
          </button>
        </div>

        {/* Filters */}
        <nav className="filters" aria-label="Filter tasks">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-btn ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </nav>

        {/* Task List */}
        <ul className="task-list" aria-label="Task list">
          {filtered.length === 0 ? (
            <li className="empty">
              <div className="empty-icon" aria-hidden="true">✦</div>
              <p className="empty-text">
                {filter === 'all'
                  ? 'No tasks yet. Add one above.'
                  : 'Nothing here.'}
              </p>
            </li>
          ) : (
            filtered.map(task => (
              <li
                key={task.id}
                className={`task-item ${task.done ? 'done' : ''}`}
              >
                <div className={`priority-bar ${task.priority}`} aria-hidden="true" />
                <button
                  className={`checkbox ${task.done ? 'checked' : ''}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? 'Mark as incomplete' : 'Mark as complete'}
                />
                <span className="task-text">{task.text}</span>
                <span className={`priority-pill ${task.priority}`}>
                  {task.priority}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        {/* Footer */}
        <div className="footer-actions">
          <button className="clear-btn" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>
      </main>
    </div>
  );
}
