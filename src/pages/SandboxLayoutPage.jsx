import { Link } from 'react-router-dom'

const cardClass = 'h-14 w-14 rounded-lg bg-reeva-main text-white flex items-center justify-center font-semibold'

export default function SandboxLayoutPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-800">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sandbox / Layout
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Belajar Flex, Padding, Margin</h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Di tiap contoh ada class yang sudah aktif dan opsi class yang bisa kamu
            coba dengan cara comment/uncomment.
          </p>
          <Link
            to="/sandbox"
            className="mt-4 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Back to Sandbox
          </Link>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">1) Flex Direction & Gap</h2>
          <p className="mt-1 text-sm text-slate-600">Ubah susunan item dari horizontal ke vertical.</p>

          <div className="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            {/* Aktif sekarang: row */}
            <div className="flex flex-row gap-3">
              {/* Coba ganti ke ini: */}
              {/* <div className="flex flex-col gap-3"> */}
              <div className={cardClass}>A</div>
              <div className={cardClass}>B</div>
              <div className={cardClass}>C</div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">2) Padding</h2>
          <p className="mt-1 text-sm text-slate-600">Padding menambah ruang di dalam elemen.</p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-reeva-main p-2 text-white">
              {/* Aktif sekarang: p-2 */}
              {/* Coba ganti ke p-6 untuk padding lebih besar */}
              {/* <div className="rounded-xl bg-reeva-main p-6 text-white"> */}
              <p className="font-semibold">Box Kecil</p>
              <p className="text-sm opacity-90">Padding: p-2</p>
            </div>

            <div className="rounded-xl bg-bst-main p-6 text-slate-900">
              <p className="font-semibold">Box Besar</p>
              <p className="text-sm opacity-80">Padding: p-6</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">3) Margin</h2>
          <p className="mt-1 text-sm text-slate-600">Margin mengatur jarak antar elemen.</p>

          <div className="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <div className="rounded-lg bg-warning-main p-3 text-slate-900">
              Box Pertama
            </div>

            <div className="mt-2 rounded-lg bg-danger-main p-3 text-white">
              {/* Aktif sekarang: mt-2 */}
              {/* Coba ubah ke mt-8 untuk jarak lebih jauh */}
              {/* <div className="mt-8 rounded-lg bg-danger-main p-3 text-white"> */}
              Box Kedua
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
