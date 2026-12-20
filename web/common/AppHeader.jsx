export default function AppHeader({
  user,
  language,
  translations,
  onLanguageChange,
  onLogout,
}) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex flex-wrap gap-4 items-center justify-between">
      <div className="font-black text-2xl text-blue-700">
        ◈ Drive<span className="text-slate-900">Anyware</span>
      </div>
      <div className="flex items-center gap-3">
        <select
          aria-label="Language"
          className="border rounded-lg p-2"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
        >
          <option value="en">English</option>
          <option value="mr">मराठी</option>
          <option value="hi">हिंदी</option>
        </select>
        {user && (
          <span className="text-sm text-slate-600">
            {user.name} · {user.role}
          </span>
        )}
        {user && (
          <button className="text-red-600 font-semibold" onClick={onLogout}>
            {translations.logout}
          </button>
        )}
      </div>
    </header>
  );
}
