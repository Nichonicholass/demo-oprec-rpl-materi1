import { Link } from 'react-router-dom'

const challengeItems = [
  {
    id: 'smart-button',
    title: 'Component Challenge: Smart Button',
    description:
      'Bikin tombol reusable dengan variant, size, disabled, loading, dan optional icon.',
  },
  {
    id: 'info-box',
    title: 'Component Challenge: Info Box',
    description:
      'Bikin komponen box berisi header, sub judul, dan angka untuk kebutuhan dashboard card.',
  },
  {
    id: 'fetching-users',
    title: 'Fetching Challenge: Search and Filter Users',
    description:
      'Ambil 10 data user dari JSONPlaceholder pakai axios dengan search, loading, error, dan empty state.',
  },
  {
    id: 'mini-productivity-timer',
    title: 'Hooks Challenge: Mini Productivity Timer',
    description:
      'Bikin timer pomodoro sederhana dengan start, pause, reset, input menit, dan cleanup interval.',
  },
]

export default function SandboxChallengePage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sandbox / Challenge
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Mini Challenge Playground
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Pilih challenge di bawah untuk latihan component dan async data flow.
          </p>
          <Link
            to="/sandbox"
            className="mt-4 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Back to Sandbox
          </Link>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {challengeItems.map((item) => (
            <Link
              key={item.id}
              to={`/challenge/components/${item.id}`}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  )
}
