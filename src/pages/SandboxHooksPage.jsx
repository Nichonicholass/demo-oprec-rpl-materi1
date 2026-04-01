import { Link } from 'react-router-dom'

const hookTopics = [
  { slug: 'input-state', title: 'useState Input Handling' },
  { slug: 'like-toggle', title: 'useState Toggle / Counter' },
  { slug: 'effect-mount', title: 'useEffect Lifecycle (Mount)' },
  { slug: 'effect-dependency', title: 'useEffect Dependency' },
  { slug: 'ref-focus', title: 'useRef Auto Focus' },
  { slug: 'local-storage', title: 'Custom Hook useLocalStorage' },
]

export default function SandboxHooksPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sandbox / Hooks
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Demo React Hooks
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Fokus ke useState, useEffect, useRef, dan custom hook.
          </p>
          <Link
            to="/sandbox"
            className="mt-4 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Back to Sandbox
          </Link>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {hookTopics.map((topic) => (
            <Link
              key={topic.slug}
              to={`/sandbox/hooks/${topic.slug}`}
              className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Topic
              </p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">{topic.title}</h2>
            </Link>
          ))}
        </section>
      </div>
    </main>
  )
}
