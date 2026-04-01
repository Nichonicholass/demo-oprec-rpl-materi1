import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function FetchingNativePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [posts, setPosts] = useState([])

  function loadPostsWithFetch() {
    setIsLoading(true)
    setError('')

    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        // Manual parse JSON dari body response.
        return response.json()
      })
      .then((json) => {
        setPosts(json)
      })
      .catch((err) => {
        setError(err.message || 'Terjadi error')
      })
      .finally(() => {
        // Loading state perlu diatur manual.
        setIsLoading(false)
      })
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Fetch API (Native)</h1>
        <p className="text-slate-600">Contoh memakai fetch().then().then() dan response.json() manual.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <button
            type="button"
            onClick={loadPostsWithFetch}
            disabled={isLoading}
            className="rounded-lg bg-info-main px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
          >
            {isLoading ? 'Loading...' : 'Load Posts (Fetch)'}
          </button>

          {error && (
            <p className="mt-3 rounded-lg bg-danger-main/10 p-3 text-sm font-semibold text-danger-hover">
              Error: {error}
            </p>
          )}

          <ul className="mt-4 space-y-2">
            {posts.map((post) => (
              <li key={post.id} className="rounded-lg bg-slate-50 p-3">
                <p className="text-sm font-semibold text-slate-900">{post.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
{`fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return response.json() // manual
  })
  .then((json) => setData(json))
  .catch((err) => setError(err.message))
  .finally(() => setIsLoading(false)) // manual`}
        </pre>

        <Link to="/sandbox/fetching" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke Fetching Menu
        </Link>
      </div>
    </main>
  )
}
