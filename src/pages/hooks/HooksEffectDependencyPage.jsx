import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const options = ['React', 'Vite', 'Tailwind']

export default function HooksEffectDependencyPage() {
  const [selected, setSelected] = useState(options[0])
  const [message, setMessage] = useState('')

  useEffect(() => {
    const text = `State berubah ke: ${selected}`
    setMessage(text)
    console.log(text)
  }, [selected])

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">useEffect: Dependency</h1>
        <p className="text-slate-600">Effect hanya jalan saat state selected berubah.</p>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <div className="flex flex-wrap gap-2">
            {options.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelected(item)}
                className={[
                  'rounded-lg px-4 py-2 text-sm font-semibold transition',
                  selected === item ? 'bg-info-main text-white' : 'bg-slate-200 text-slate-700',
                ].join(' ')}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-700">{message}</p>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
