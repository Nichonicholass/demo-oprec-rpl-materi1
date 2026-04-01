import { Link } from 'react-router-dom'

const topics = [
  {
    slug: 'fetch-api',
    title: 'Fetch API (Native)',
    desc: 'Demo fetch().then().then(), manual json(), dan loading state manual.',
  },
  {
    slug: 'axios',
    title: 'Axios (Library)',
    desc: 'Demo response.data dan error handling lebih rapi via catch.',
  },
]

export default function SandboxFetchingPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sandbox / Fetching
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Demo Fetch API vs Axios
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Menggunakan JSONPlaceholder untuk membandingkan pengalaman data fetching.
          </p>
          <Link
            to="/sandbox"
            className="mt-4 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Back to Sandbox
          </Link>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              to={`/sandbox/fetching/${topic.slug}`}
              className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-slate-900">{topic.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{topic.desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  )
}
