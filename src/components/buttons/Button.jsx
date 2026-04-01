import React from 'react'
import { ImSpinner } from 'react-icons/im'
import clsxm from '../../lib/clsxm'

const buttonVariants = ['info', 'success', 'warning', 'danger', 'outline', 'default']
const buttonSizes = ['sm', 'md', 'lg']

const Button = React.forwardRef(function Button(
  {
    children,
    className,
    disabled: buttonDisabled,
    isLoading = false,
    variant = 'info',
    size = 'md',
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    leftIconClassName,
    rightIconClassName,
    ...rest
  },
  ref,
) {
  const disabled = isLoading || buttonDisabled

  const sizeClass = {
    lg: 'min-h-[2.75rem] px-3.5 text-base md:min-h-[3rem]',
    md: 'min-h-[2.25rem] px-3 text-sm md:min-h-[2.5rem] md:text-base',
    sm: 'min-h-[1.75rem] px-2 text-xs md:min-h-[2rem] md:text-sm',
  }

  const variantClass = {
    info: [
      'bg-info-main text-typo-main',
      'hover:bg-info-hover hover:text-typo-white',
      'active:bg-info-light active:text-typo-main',
      'focus-visible:ring-info-main/40',
    ],
    success: [
      'bg-success-main text-typo-main',
      'hover:bg-success-hover hover:text-typo-white',
      'active:bg-success-light active:text-typo-main',
      'focus-visible:ring-success-main/40',
    ],
    warning: [
      'bg-warning-main text-typo-main',
      'hover:bg-warning-hover hover:text-typo-white',
      'active:bg-warning-light active:text-typo-main',
      'focus-visible:ring-warning-main/40',
    ],
    danger: [
      'bg-danger-main text-typo-main',
      'hover:bg-danger-hover hover:text-typo-white',
      'active:bg-danger-light active:text-typo-main',
      'focus-visible:ring-danger-main/40',
    ],
    outline: [
      'border-2 border-typo-outline-1 bg-transparent text-typo-main',
      'hover:bg-slate-100',
      'disabled:border-typo-outline-2 disabled:text-typo-inline',
      'focus-visible:ring-slate-400/40',
    ],
    default: [
      'bg-typo-main text-typo-white',
      'hover:bg-typo-secondary',
      'active:bg-typo-outline-1',
      'focus-visible:ring-typo-main/40',
    ],
  }

  const iconGap = {
    lg: 'mr-3',
    md: 'mr-2',
    sm: 'mr-1',
  }

  const rightIconGap = {
    lg: 'ml-3',
    md: 'ml-2',
    sm: 'ml-1',
  }

  const safeVariant = buttonVariants.includes(variant) ? variant : 'info'
  const safeSize = buttonSizes.includes(size) ? size : 'md'

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      className={clsxm(
        'inline-flex items-center justify-center rounded-lg py-2 font-medium shadow-sm',
        'focus:outline-none focus-visible:ring',
        'transition-colors duration-100',
        sizeClass[safeSize],
        variantClass[safeVariant],
        'disabled:cursor-not-allowed disabled:opacity-70',
        isLoading && 'relative text-transparent transition-none hover:text-transparent',
        className,
      )}
      {...rest}
    >
      {isLoading && (
        <span
          className={clsxm(
            'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
            ['info', 'success', 'warning', 'danger', 'default'].includes(safeVariant)
              ? 'text-typo-white'
              : 'text-typo-main',
          )}
        >
          <ImSpinner size={18} className="animate-spin" />
        </span>
      )}

      {LeftIcon && !isLoading && (
        <span className={iconGap[safeSize]}>
          <LeftIcon className={clsxm('text-base', leftIconClassName)} />
        </span>
      )}

      {!isLoading && children}

      {RightIcon && !isLoading && (
        <span className={rightIconGap[safeSize]}>
          <RightIcon className={clsxm('text-base', rightIconClassName)} />
        </span>
      )}
    </button>
  )
})

export default Button
