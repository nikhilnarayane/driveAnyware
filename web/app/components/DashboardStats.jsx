export default function DashboardStats({
  courseCount,
  completedCount,
  inProgressCount,
  translations,
}) {
  const stats = [
    [translations.courses, courseCount],
    [translations.completed, completedCount],
    [translations.progress, inProgressCount],
  ];

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="bg-white p-5 rounded-2xl border border-slate-100"
          >
            <p className="text-slate-500 text-sm">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="font-bold text-xl mb-4">Featured courses</h2>
    </>
  );
}
