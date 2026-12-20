export default function AuthForm({
  page,
  setPage,
  form,
  setForm,
  message,
  translations,
  onAuth,
}) {
  const title =
    page === "register"
      ? translations.register
      : page === "forgot"
        ? "Reset password"
        : translations.login;

  function submit(event) {
    event.preventDefault();
    const action =
      page === "register" ? "register" : page === "forgot" ? "forgot" : "login";
    onAuth(action);
  }

  return (
    <main className="max-w-md mx-auto mt-10 bg-white shadow-sm rounded-3xl p-7">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <p className="text-slate-500 mb-6">Driver learning, made simple.</p>
      <form onSubmit={submit} className="space-y-4">
        {page === "register" && (
          <input
            required
            className="w-full border rounded-xl p-3"
            placeholder="Full name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        )}
        <input
          type="email"
          required
          className="w-full border rounded-xl p-3"
          placeholder="Email address"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        {page !== "forgot" && (
          <input
            type="password"
            minLength={8}
            required
            className="w-full border rounded-xl p-3"
            placeholder="Password"
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        )}
        {page === "register" && (
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(event) =>
                setForm({ ...form, consent: event.target.checked })
              }
              required
            />
            I agree to the Terms and Privacy Policy
          </label>
        )}
        <button className="w-full bg-blue-700 text-white rounded-xl p-3 font-semibold">
          {page === "register"
            ? translations.register
            : page === "forgot"
              ? "Send reset request"
              : translations.login}
        </button>
      </form>
      <div className="flex justify-between mt-5 text-blue-700 text-sm">
        <button
          onClick={() => setPage(page === "register" ? "login" : "register")}
        >
          {page === "register"
            ? "Already registered? Login"
            : translations.register}
        </button>
        <button onClick={() => setPage(page === "forgot" ? "login" : "forgot")}>
          {page === "forgot" ? "Back to login" : "Forgot password?"}
        </button>
      </div>
      {message && (
        <p role="status" className="mt-4 text-sm text-orange-700">
          {message}
        </p>
      )}
    </main>
  );
}
