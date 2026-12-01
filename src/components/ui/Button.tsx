import type { ReactNode } from 'react'
import { Magnetic } from '@/components/animations/Magnetic'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  external?: boolean
  className?: string
}

/** Magnetic pill button. The green fill rises from below on hover. */
export function Button({ children, href, onClick, variant = 'primary', external, className = '' }: Props) {
  const base =
    'group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300'
  const look =
    variant === 'primary'
      ? 'bg-ink text-white'
      : 'border border-ink/15 bg-white/60 text-ink backdrop-blur hover:text-white'
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-[101%] rounded-full bg-green transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
      />
      <span className="relative">{children}</span>
      <span
        aria-hidden="true"
        className="relative grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-white/15 group-hover:bg-white/25"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" className="transition-transform duration-500 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">
          <path d="M3 9L9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      </span>
    </>
  )
  return (
    <Magnetic strength={0.25}>
      {href ? (
        <a
          href={href}
          onClick={onClick ? (e) => (e.preventDefault(), onClick()) : undefined}
          className={`${base} ${look} ${className}`}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={`${base} ${look} ${className}`}>
          {inner}
        </button>
      )}
    </Magnetic>
  )
}
