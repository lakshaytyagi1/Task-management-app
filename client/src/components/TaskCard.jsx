const priorityStyles = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-red-100 text-red-700',
};

const statusStyles = {
  todo: 'bg-slate-100 text-slate-600',
  'in-progress': 'bg-amber-100 text-amber-700',
  done: 'bg-emerald-100 text-emerald-700',
};

const statusLabels = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TaskCard({ task, onEdit, onDelete, onAdvance }) {
  const overdue =
    task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`font-semibold ${
            task.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </h3>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-1 text-sm text-slate-500">{task.description}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <button
          onClick={() => onAdvance(task)}
          className={`rounded-full px-2 py-0.5 font-medium ${statusStyles[task.status]}`}
        >
          {statusLabels[task.status]}
        </button>
        {task.dueDate && (
          <span className={overdue ? 'font-medium text-red-500' : 'text-slate-400'}>
            Due {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
        <button
          onClick={() => onEdit(task)}
          className="text-sm font-medium text-slate-600 hover:text-indigo-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task)}
          className="text-sm font-medium text-slate-600 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
