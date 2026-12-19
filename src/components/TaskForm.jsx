import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Sedang');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || title.length > 60) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false
    };

    onAddTask(newTask);
    setTitle('');
    setPriority('Sedang');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Nama Tugas</label>
        <input
          id="title"
          type="text"
          placeholder="Masukkan judul tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={60}
        />
        <small>{title.length}/60 karakter</small>
      </div>

      <div className="form-group">
        <label htmlFor="priority">Prioritas</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={!title.trim() || title.length > 60}
      >
        + Tambahkan Tugas
      </button>
    </form>
  );
}

export default TaskForm;