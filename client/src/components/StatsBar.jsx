function StatCard({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className={`text-2xl font-bold ${accent}`}>{value}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </div>
    </div>
  );
}

export default function StatsBar({ tasks }) {
  const now = new Date();
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const overdue = tasks.filter(
    (t) => t.dueDate && t.status !== 'done' && new Date(t.dueDate) < now
  ).length;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard label="Total" value={total} accent="text-slate-900" />
      <StatCard label="In progress" value={inProgress} accent="text-amber-500" />
      <StatCard label="Completed" value={done} accent="text-emerald-500" />
      <StatCard label="Overdue" value={overdue} accent="text-red-500" />
    </div>
  );
}
