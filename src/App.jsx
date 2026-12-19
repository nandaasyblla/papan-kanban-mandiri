import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('kanban-mandiri-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      'kanban-mandiri-tasks',
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>My Kanban Board</h1>
        <p>Kelola tugas praktikum dengan lebih mudah dan teratur.</p>
      </header>

      <main>
        <section className="form-section">
          <h2>Tambah Tugas Baru</h2>
          <TaskForm onAddTask={handleAddTask} />
        </section>

        <section className="task-section">
          <h2>Daftar Tugas</h2>

          {tasks.length === 0 ? (
            <p className="empty-message">
              Belum ada tugas. Silakan tambahkan tugas baru.
            </p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-card" key={task.id}>
                  <h3>{task.title}</h3>
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 My Kanban Board | Praktikum Pemrograman Web</p>
      </footer>
    </div>
  );
}

export default App;