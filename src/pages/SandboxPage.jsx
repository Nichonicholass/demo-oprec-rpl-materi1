import { Link } from 'react-router-dom'

export default function SandboxPage() {
  const data = ['layout', 'color', 'button', 'hooks', 'fetching']

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-10">
      <h1 className="mb-6 text-center text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
        Schematics 2024 Sandbox
      </h1>
      <div className="flex max-w-xl flex-wrap justify-center gap-4">
        {data.map((item) => (
          <Link
            to={`/sandbox/${item}`}
            key={item}
            className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold tracking-wide text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            {item.toUpperCase()}
          </Link>
        ))}
      </div>
    </main>
  )
}
