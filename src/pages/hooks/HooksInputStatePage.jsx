import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function HooksInputStatePage() {
  const [name, setName] = useState('')

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">useState: Input Handling</h1>
        <p className="text-slate-600">Apa yang kamu ketik akan tampil real-time di bawah.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <label className="mb-2 block text-sm font-semibold text-slate-700">Nama kamu</label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ketik sesuatu..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-info-main"
          />

          <p className="mt-4 text-sm text-slate-600">Preview:</p>
          <p className="mt-1 rounded-lg bg-slate-50 p-3 font-semibold text-slate-900">
            Halo, {name || '...'}
          </p>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
