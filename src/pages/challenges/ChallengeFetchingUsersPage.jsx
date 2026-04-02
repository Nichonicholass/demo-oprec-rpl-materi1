import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import UserResultBox from '../../components/challenge/UserResultBox'

export default function ChallengeFetchingUsersPage() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  function fetchUsers() {
    setIsLoading(true)
    setError('')

    axios
      .get('https://jsonplaceholder.typicode.com/users', {
        params: { _limit: 10 },
      })
      .then((response) => {
        setUsers(response.data)
      })
      .catch((err) => {
        const status = err.response?.status
        setError(status ? `Request gagal (${status})` : err.message || 'Network Error')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    let isMounted = true

    axios
      .get('https://jsonplaceholder.typicode.com/users', {
        params: { _limit: 10 },
      })
      .then((response) => {
        if (!isMounted) return
        setUsers(response.data)
      })
      .catch((err) => {
        if (!isMounted) return
        const status = err.response?.status
        setError(status ? `Request gagal (${status})` : err.message || 'Network Error')
      })
      .finally(() => {
        if (!isMounted) return
        setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    if (!keyword) return users

    return users.filter((user) => {
      const searchable = [
        user.name,
        user.username,
        user.email,
        user.address?.city,
        user.company?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchable.includes(keyword)
    })
  }, [search, users])

  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Challenge / Fetching Users
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Fetching Challenge: Search and Filter Users
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Ambil data user dari JSONPlaceholder pakai axios, lalu tampilkan state loading, error, dan empty state dengan UX yang rapih.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Target: async flow yang jelas dan state handling lengkap.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/challenge/components"
              className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Back to Challenge
            </Link>
            <button
              type="button"
              onClick={fetchUsers}
              disabled={isLoading}
              className="inline-flex rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Loading...' : 'Refetch Users'}
            </button>
          </div>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="search-users">
            Search users
          </label>
          <input
            id="search-users"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama, username, email, kota, atau company..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-sky-300 transition focus:border-sky-500 focus:ring"
          />

          {isLoading && (
            <p className="mt-4 rounded-lg bg-sky-50 p-3 text-sm font-medium text-sky-700">
              Loading users...
            </p>
          )}

          {!isLoading && error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
              Error: {error}
            </p>
          )}

          {!isLoading && !error && filteredUsers.length === 0 && (
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm font-medium text-amber-700">
              Data user tidak ditemukan untuk keyword "{search}".
            </p>
          )}

          {!isLoading && !error && filteredUsers.length > 0 && (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {filteredUsers.map((user) => (
                <UserResultBox key={user.id} user={user} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
