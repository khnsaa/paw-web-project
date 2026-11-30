import { useState, useEffect, type FormEvent } from 'react';
import type { Task, TaskList, CourseName } from './types/task';
import { loadStorage, saveStorage } from './utils/storage';
import { TechExplanation } from './components/TechExplanation';
import './App.css';

const STORAGE_KEY = 'paw_tasks_alya_v1';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'Digital Task Garden';
const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';
const AUTHOR_NAME = import.meta.env.VITE_AUTHOR_NAME || 'Alya Khansa Dzafira';
const AUTHOR_NIM = import.meta.env.VITE_AUTHOR_NIM || '1247050105';

export function App() {
  const [tasks, setTasks] = useState<TaskList>(() =>
    loadStorage<TaskList>(STORAGE_KEY, [
      {
        id: '1',
        title: 'Tugas Pertemuan 6: Git, npm, TypeScript, dan Vite',
        course: 'Pengembangan Aplikasi Web',
        deadline: '2026-11-30',
        sks: 3,
        isCompleted: false,
        status: 'Belum Selesai',
      },
    ])
  );

  const [title, setTitle] = useState('');
  const [course, setCourse] = useState<CourseName>('Pengembangan Aplikasi Web');
  const [deadline, setDeadline] = useState('');
  const [sks, setSks] = useState<number>(3);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    saveStorage<TaskList>(STORAGE_KEY, tasks);
  }, [tasks]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;

    if (editingId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingId ? { ...t, title: title.trim(), course, deadline, sks } : t
        )
      );
      setEditingId(null);
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: title.trim(),
        course,
        deadline,
        sks,
        isCompleted: false,
        status: 'Belum Selesai',
      };
      setTasks((prev) => [newTask, ...prev]);
    }

    setTitle('');
    setDeadline('');
    setSks(3);
  };

  const handleEdit = (task: Task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setCourse(task.course);
    setDeadline(task.deadline);
    setSks(task.sks);
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setTitle('');
      setDeadline('');
    }
  };

  const toggleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextState = !t.isCompleted;
        return {
          ...t,
          isCompleted: nextState,
          status: nextState ? 'Selesai' : 'Belum Selesai',
        };
      })
    );
  };

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <div className="garden-wrapper">
      <div className="top-ticker">
        <span>✿ {APP_NAME.toUpperCase()} v{APP_VERSION}</span>
        <span>{AUTHOR_NAME} ({AUTHOR_NIM})</span>
      </div>

      <header className="hero-card">
        <div className="nav-back">
          <a href="../">← Kembali ke Halaman Profil</a>
        </div>
        <span className="pill-badge">TUGAS PERTEMUAN 6 • PAW</span>
        <h1>DIGITAL TASK GARDEN</h1>
        <p>Manajemen Daftar Tugas Kuliah berbasis React, TypeScript, dan Vite</p>
        <div className="progress-box">
          Selesai: <strong>{completedCount}</strong> dari <strong>{tasks.length}</strong> Tugas
        </div>
      </header>

      <section className="retro-window">
        <div className="window-header">
          <span>{editingId ? 'EDIT_TUGAS.EXE' : 'TAMBAH_TUGAS.EXE'}</span>
          <span>[_][□][×]</span>
        </div>
        <form onSubmit={handleSubmit} className="window-content task-form">
          <input
            type="text"
            placeholder="Judul tugas kuliah..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="form-grid">
            <select value={course} onChange={(e) => setCourse(e.target.value as CourseName)}>
              <option value="Pengembangan Aplikasi Web">Pengembangan Aplikasi Web</option>
              <option value="Pemrograman Mobile">Pemrograman Mobile</option>
              <option value="Manajemen Basis Data">Manajemen Basis Data</option>
              <option value="Rekayasa Perangkat Lunak">Rekayasa Perangkat Lunak</option>
              <option value="Jaringan Komputer">Jaringan Komputer</option>
            </select>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
            <input
              type="number"
              min={1}
              max={6}
              value={sks}
              onChange={(e) => setSks(Number(e.target.value))}
              required
            />
          </div>
          <div className="btn-row">
            <button type="submit" className="btn-primary">
              {editingId ? 'Simpan Perubahan' : '+ Tambah Tugas'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  setDeadline('');
                }}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="retro-window">
        <div className="window-header">
          <span>DAFTAR_TUGAS.DIR ({tasks.length})</span>
          <span>[_][□][×]</span>
        </div>
        <div className="window-content task-list">
          {tasks.length === 0 ? (
            <p className="empty-text">Belum ada tugas kuliah. Tambahkan tugas baru di atas!</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.isCompleted ? 'done' : ''}`}>
                <div>
                  <div className="meta-row">
                    <span className="course-tag">{task.course}</span>
                    <span className={`status-tag ${task.isCompleted ? 'is-done' : 'is-pending'}`}>
                      {task.status}
                    </span>
                    <span className="date-tag">📅 {task.deadline} • {task.sks} SKS</span>
                  </div>
                  <h3>{task.title}</h3>
                </div>
                <div className="action-btns">
                  <button onClick={() => toggleStatus(task.id)}>
                    {task.isCompleted ? '↩ Batal Selesai' : '✓ Selesai'}
                  </button>
                  <button onClick={() => handleEdit(task)}>✎ Edit</button>
                  <button onClick={() => handleDelete(task.id)}>🗑 Hapus</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <TechExplanation />
    </div>
  );
}

export default App;