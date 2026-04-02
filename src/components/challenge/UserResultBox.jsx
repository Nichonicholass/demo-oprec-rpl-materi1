export default function UserResultBox({ user }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        User #{user.id}
      </p>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{user.name}</h3>
      <p className="mt-1 text-sm text-slate-600">@{user.username}</p>

      <dl className="mt-4 space-y-2 text-sm text-slate-700">
        <div className="flex flex-col gap-1">
          <dt className="font-medium text-slate-500">Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-medium text-slate-500">City</dt>
          <dd>{user.address?.city || '-'}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-medium text-slate-500">Company</dt>
          <dd>{user.company?.name || '-'}</dd>
        </div>
      </dl>
    </article>
  )
}
