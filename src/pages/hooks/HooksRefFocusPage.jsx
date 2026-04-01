import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function HooksRefFocusPage() {
  const commentRef = useRef(null)

  useEffect(() => {
    commentRef.current?.focus()
  }, [])

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">useRef: Auto Focus</h1>
        <p className="text-slate-600">Input komentar otomatis fokus saat halaman dibuka.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <label className="mb-2 block text-sm font-semibold text-slate-700">Komentar</label>
          <input
            ref={commentRef}
            placeholder="Tulis komentar di sini..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-info-main"
          />

          <button
            type="button"
            onClick={() => commentRef.current?.focus()}
            className="mt-3 rounded-lg bg-info-main px-4 py-2 text-sm font-semibold text-white"
          >
            Focus lagi
          </button>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
