export default function DashboardShell({
  user,
  page,
  message,
  translations,
  onNavigate,
  children,
}) {
  const navItems = [
    ["home", translations.home],
    ["courses", translations.courses],
    ...(user.role !== "user"
      ? [
          ["users", translations.users],
          ["manage", translations.manage],
        ]
      : []),
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-8 grid grid-cols-1 md:grid-cols-[210px_1fr] gap-6">
      <nav className="bg-white rounded-2xl p-4 h-fit flex md:flex-col gap-2 flex-wrap">
        {navItems.map(([key, label]) => (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            className={
              "text-left rounded-xl px-4 py-3 font-semibold " +
              (page === key ? "bg-blue-700 text-white" : "hover:bg-slate-100")
            }
          >
            {label}
          </button>
        ))}
      </nav>
      <main className="min-w-0">
        <div className="bg-gradient-to-r from-blue-800 to-indigo-600 text-white rounded-3xl p-7 mb-6">
          <p className="text-blue-100">
            {translations.welcome}, {user.name} 👋
          </p>
          <h1 className="text-3xl font-bold mt-2">{translations.learning}</h1>
          <p className="mt-2 text-blue-100">
            Learn safer driving, one lesson at a time.
          </p>
        </div>
        {message && (
          <p
            role="status"
            className="bg-amber-50 text-amber-800 rounded-xl p-3 mb-4"
          >
            {message}
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
