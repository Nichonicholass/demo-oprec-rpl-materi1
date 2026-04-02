import { ImSpinner2 } from 'react-icons/im'
import clsxm from '../../lib/clsxm'

const sizeClass = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm md:text-base',
  lg: 'h-12 px-5 text-base',
}

const variantClass = {
  primary: 'bg-sky-600 text-white hover:bg-sky-700',
  success: 'bg-emerald-600 text-white hover:bg-emerald-700',
  warning: 'bg-amber-500 text-slate-900 hover:bg-amber-600',
  outline:
    'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50',
}

export default function SmartButtonChallenge({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon: Icon,
  className,
  ...rest
}) {
  const safeVariant = variantClass[variant] ? variant : 'primary'
  const safeSize = sizeClass[size] ? size : 'md'
  const isDisabled = disabled || loading

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={clsxm(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300',
        'disabled:cursor-not-allowed disabled:opacity-60',
        sizeClass[safeSize],
        variantClass[safeVariant],
        className,
      )}
      {...rest}
    >
      {loading && <ImSpinner2 className="animate-spin" />}
      {!loading && Icon && <Icon />}
      <span>{loading ? 'Loading...' : children}</span>
    </button>
  )
}
