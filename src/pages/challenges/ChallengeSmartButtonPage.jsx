import { Link } from 'react-router-dom'
import { BiPlus } from 'react-icons/bi'
import SmartButtonChallenge from '../../components/challenge/SmartButtonChallenge'

const variants = ['primary', 'success', 'warning', 'outline']
const sizes = ['sm', 'md', 'lg']

export default function ChallengeSmartButtonPage() {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Challenge / Smart Button
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Component Challenge: Smart Button
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Challenge: bikin komponen tombol dengan props <strong>variant</strong>, <strong>size</strong>, <strong>disabled</strong>, <strong>loading</strong>, dan <strong>icon</strong> optional.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Target: paham props, conditional class, dan reusable component.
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

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Preview Playground</h2>
          <div className="mt-4 space-y-4">
            {variants.map((variant) => (
              <div key={variant} className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {variant}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {sizes.map((size) => (
                    <SmartButtonChallenge key={`${variant}-${size}`} variant={variant} size={size} icon={BiPlus}>
                      {variant} {size}
                    </SmartButtonChallenge>
                  ))}
                  <SmartButtonChallenge variant={variant} size="md" loading>
                    Loading
                  </SmartButtonChallenge>
                  <SmartButtonChallenge variant={variant} size="md" disabled>
                    Disabled
                  </SmartButtonChallenge>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
