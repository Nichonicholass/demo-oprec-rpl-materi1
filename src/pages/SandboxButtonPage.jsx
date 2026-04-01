import { Link } from 'react-router-dom'
import { BiPlus } from 'react-icons/bi'
import { BsArrowRight } from 'react-icons/bs'
import Button from '../components/buttons/Button'

const variants = ['info', 'success', 'warning', 'danger', 'outline', 'default']
const sizes = ['lg', 'md', 'sm']

function VariantSection({ variant }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold capitalize">{variant}</h2>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        {sizes.map((size) => (
          <Button key={`normal-${variant}-${size}`} variant={variant} size={size} leftIcon={BiPlus} rightIcon={BsArrowRight}>
            {variant} Button
          </Button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        {sizes.map((size) => (
          <Button
            key={`disabled-${variant}-${size}`}
            variant={variant}
            size={size}
            leftIcon={BiPlus}
            rightIcon={BsArrowRight}
            disabled
          >
            {variant} Disabled
          </Button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        {sizes.map((size) => (
          <Button
            key={`loading-${variant}-${size}`}
            variant={variant}
            size={size}
            leftIcon={BiPlus}
            rightIcon={BsArrowRight}
            isLoading
          >
            {variant} Loading
          </Button>
        ))}
      </div>
    </section>
  )
}

export default function SandboxButtonPage() {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sandbox / Button
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Button Playground</h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Demo variasi `variant`, `size`, `disabled`, dan `isLoading` untuk komponen Button.
          </p>
          <Link
            to="/sandbox"
            className="mt-4 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Back to Sandbox
          </Link>
        </header>

        {variants.map((variant) => (
          <VariantSection key={variant} variant={variant} />
        ))}
      </div>
    </main>
  )
}
