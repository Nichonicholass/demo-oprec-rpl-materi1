import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function HooksEffectMountPage() {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString())

  useEffect(() => {
    console.log('Komponen Muncul!')
  }, [])

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">useEffect: Lifecycle (Mount)</h1>
        <p className="text-slate-600">Buka console browser, pesan akan muncul sekali saat page pertama kali dirender.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <p className="text-sm text-slate-600">Mounted at:</p>
          <p className="mt-1 text-xl font-semibold text-slate-900">{mountedAt}</p>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
