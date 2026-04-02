import { Link } from 'react-router-dom'
import InfoBoxChallenge from '../../components/challenge/InfoBoxChallenge'

const statsData = [
  {
    header: 'Revenue',
    subtitle: 'Pendapatan minggu ini',
    value: 'Rp 12.450.000',
    valueClassName: 'text-emerald-600',
  },
  {
    header: 'Orders',
    subtitle: 'Jumlah pesanan hari ini',
    value: '1.284',
  },
  {
    header: 'Conversion',
    subtitle: 'Rasio checkout berhasil',
    value: '4.7%',
    valueClassName: 'text-sky-600',
  },
]

export default function ChallengeInfoBoxPage() {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Challenge / Info Box
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Component Challenge: Info Box
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Challenge: bikin komponen box yang berisi <strong>header</strong>, <strong>sub judul</strong>, dan <strong>number/value</strong> untuk kartu statistik.
          </p>
          <div className="mt-4 flex gap-3">
            <Link
              to="/challenge/components"
              className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Back to Challenge
            </Link>
            <Link
              to="/sandbox"
              className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Back to Sandbox
            </Link>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {statsData.map((item) => (
            <InfoBoxChallenge
              key={item.header}
              header={item.header}
              subtitle={item.subtitle}
              value={item.value}
              valueClassName={item.valueClassName}
            />
          ))}
        </section>
      </div>
    </main>
  )
}
