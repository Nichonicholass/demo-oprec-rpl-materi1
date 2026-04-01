import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function FetchingAxiosPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [posts, setPosts] = useState([])

  function loadPostsWithAxios() {
    setIsLoading(true)
    setError('')

    axios
      .get('https://jsonplaceholder.typicode.com/posts', {
        params: { _limit: 5 },
      })
      .then((response) => {
        // Data langsung ada di response.data.
        setPosts(response.data)
      })
      .catch((err) => {
        if (err.response) {
          // Axios otomatis bawa status code di err.response.status.
          const status = err.response.status
          if (status >= 500) {
            setError(`Server Error (${status})`)
          } else if (status >= 400) {
            setError(`Client Error (${status})`)
          } else {
            setError(`HTTP Error (${status})`)
          }
        } else {
          setError(err.message || 'Network Error')
        }
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  function load404WithAxios() {
    setIsLoading(true)
    setError('')

    axios
      .get('https://jsonplaceholder.typicode.com/not-found-demo')
      .then((response) => {
        setPosts(response.data)
      })
      .catch((err) => {
        const status = err.response?.status
        setError(`Contoh error tertangkap di catch: ${status || 'unknown'}`)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Axios (Library)</h1>
        <p className="text-slate-600">Contoh response.data langsung dan error handling berdasarkan status code.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={loadPostsWithAxios}
              disabled={isLoading}
              className="rounded-lg bg-success-main px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-70"
            >
              {isLoading ? 'Loading...' : 'Load Posts (Axios)'}
            </button>

            <button
              type="button"
              onClick={load404WithAxios}
              disabled={isLoading}
              className="rounded-lg bg-danger-main px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
            >
              Test 404 (Axios)
            </button>
          </div>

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
{`axios.get(url)
  .then((response) => {
    setData(response.data) // langsung
  })
  .catch((err) => {
    const status = err.response?.status
    // handling 404/500 lebih rapi
  })`}
        </pre>

        <Link to="/sandbox/fetching" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke Fetching Menu
        </Link>
      </div>
    </main>
  )
}
