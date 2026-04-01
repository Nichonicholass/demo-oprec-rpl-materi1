import { Link } from 'react-router-dom'
import { dataColor } from '../constants/dataColor'

export default function SandboxColorPage() {
  const groups = Object.entries(dataColor)

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900 md:p-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Sandbox / Color
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Data Color Tokens
              </h1>
              <p className="mt-3 max-w-3xl text-sm text-slate-600 md:text-base">
                Preview semua warna agar konsisten saat dipakai di komponen.
              </p>
            </div>
            <Link
              to="/sandbox"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Back to Sandbox
            </Link>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {groups.map(([groupName, shades]) => (
            <article
              key={groupName}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
            >
              <div className="border-b border-slate-200 px-4 py-3">
                <h2 className="text-lg font-semibold capitalize">{groupName}</h2>
              </div>
              <div className="space-y-3 p-4">
                {Object.entries(shades).map(([shadeName, hex]) => (
                  <div
                    key={`${groupName}-${shadeName}`}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200"
                  >
                    <div
                      className="h-14 w-14 shrink-0 rounded-lg ring-1 ring-slate-300"
                      style={{ backgroundColor: hex }}
                      aria-label={`${groupName} ${shadeName} ${hex}`}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {shadeName}
                      </p>
                      <p className="text-sm font-mono text-slate-500">{hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
