import { useState } from 'react';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');

  // Filter berdasarkan status tugas
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Aktif') return !task.completed;
    if (filter === 'Selesai') return task.completed;
    return true;
  });

  // Filter berdasarkan kata kunci judul
  const searchedTasks = filteredTasks.filter((task) =>
    task.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div>
      {/* Search Bar */}
      <div className="pencarian">
        <input
          type="text"
          className="input input-search"
          placeholder="Cari tugas berdasarkan judul..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            type="button"
            className="tombol tombol-reset"
            onClick={() => setSearch('')}
          >
            Reset
          </button>
        )}
      </div>

      {/* Filter Status */}
      <div
        className="baris"
        style={{
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div className="baris">
          {['Semua', 'Aktif', 'Selesai'].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${
                filter === status ? 'aktif' : ''
              }`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <span style={{ fontSize: '13px', color: '#4B5563' }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>

      {/* Daftar Tugas */}
      {searchedTasks.length === 0 ? (
        <p className="kosong">
          {search.trim()
            ? 'Tugas tidak ditemukan.'
            : 'Tidak ada tugas pada kategori ini.'}
        </p>
      ) : (
        <ul className="daftar-tugas">
          {searchedTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />

              <span
                className={`judul-tugas ${
                  task.completed ? 'selesai' : ''
                }`}
              >
                {task.title}
              </span>

              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>

              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;