import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function HooksLikeTogglePage() {
  const [isLiked, setIsLiked] = useState(false)
  const [count, setCount] = useState(0)

  function handleLike() {
    setIsLiked((prev) => !prev)
    setCount((prev) => (isLiked ? Math.max(prev - 1, 0) : prev + 1))
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">useState: Toggle / Counter</h1>
        <p className="text-slate-600">Klik tombol untuk ubah state like dan warna tombol.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <button
            type="button"
            onClick={handleLike}
            className={[
              'rounded-lg px-5 py-2 font-semibold transition',
              isLiked ? 'bg-danger-main text-white' : 'bg-slate-300 text-slate-700',
            ].join(' ')}
          >
            {isLiked ? 'Liked' : 'Like'}
          </button>

          <p className="mt-3 text-sm text-slate-600">Total like: {count}</p>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
