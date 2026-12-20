export default function UserManagement({ users, onAction }) {
  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="font-bold text-xl mb-4">User approvals</h2>
      {users.map((user) => (
        <div
          key={user._id}
          className="flex flex-wrap items-center justify-between gap-3 border-b py-3"
        >
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-slate-500">
              {user.email} · {user.status} ·{" "}
              {user.subscriptionActive ? "Subscribed" : "No subscription"}
            </p>
          </div>
          <div className="flex gap-2">
            {["approved", "rejected"].map((status) => (
              <button
                key={status}
                className="border rounded-lg px-3 py-2 text-sm"
                onClick={() =>
                  onAction("/admin/users/" + user._id, { status }, "PATCH")
                }
              >
                {status}
              </button>
            ))}
            <button
              className="bg-blue-50 rounded-lg px-3 py-2 text-sm"
              onClick={() =>
                onAction(
                  "/admin/users/" + user._id + "/subscription",
                  { active: !user.subscriptionActive },
                  "PATCH",
                )
              }
            >
              Toggle access
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
