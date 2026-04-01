import { Link } from 'react-router-dom'
import useLocalStorage from '../../hooks/useLocalStorage'

export default function HooksLocalStoragePage() {
  const [name, setName] = useLocalStorage('demo-name', '')
  const [isSubscribed, setIsSubscribed] = useLocalStorage('demo-subscribed', false)

  function handleReset() {
    setName('')
    setIsSubscribed(false)
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Custom Hook: useLocalStorage</h1>
        <p className="text-slate-600">State tetap tersimpan walau halaman di-refresh.</p>

        <div className="space-y-4 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Nama</label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Masukkan nama..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-info-main"
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={isSubscribed}
              onChange={(event) => setIsSubscribed(event.target.checked)}
            />
            Subscribe newsletter
          </label>

          <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
            <p>Preview nama: {name || '-'}</p>
            <p>Status subscribe: {isSubscribed ? 'Ya' : 'Tidak'}</p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-danger-main px-4 py-2 text-sm font-semibold text-white"
          >
            Reset Data
          </button>
        </div>

        <Link to="/sandbox/hooks" className="text-sm font-semibold text-info-hover hover:underline">
          Kembali ke daftar Hooks
        </Link>
      </div>
    </main>
  )
}
