import { useEffect, useState, useCallback } from 'react';
import api from '../api/client.js';
import StatsBar from '../components/StatsBar.jsx';
import Filters from '../components/Filters.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskFormModal from '../components/TaskFormModal.jsx';

const nextStatus = {
  todo: 'in-progress',
  'in-progress': 'done',
  done: 'todo',
};

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      const res = await api.get('/tasks', { params });
      setTasks(res.data);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchTasks, 250);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(task) {
    setEditing(task);
    setModalOpen(true);
  }

  async function handleSave(data) {
    if (editing) {
      await api.put(`/tasks/${editing._id}`, data);
    } else {
      await api.post('/tasks', data);
    }
    setModalOpen(false);
    setEditing(null);
    fetchTasks();
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    await api.delete(`/tasks/${task._id}`);
    fetchTasks();
  }

  async function handleAdvance(task) {
    await api.put(`/tasks/${task._id}`, { status: nextStatus[task.status] });
    fetchTasks();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your tasks</h1>
          <p className="text-sm text-slate-500">Plan, track, and finish your work.</p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          + New task
        </button>
      </div>

      <div className="mt-6">
        <StatsBar tasks={tasks} />
      </div>

      <div className="mt-6">
        <Filters filters={filters} onChange={setFilters} />
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="py-16 text-center text-slate-400">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center">
            <p className="text-slate-500">No tasks yet.</p>
            <button
              onClick={openCreate}
              className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
            >
              Create your first task
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEdit}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
              />
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <TaskFormModal
          task={editing}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}
    </main>
  );
}
