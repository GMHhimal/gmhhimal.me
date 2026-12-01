import { useId, type CSSProperties } from 'react'
import { LOGO_H, LOGO_PATH, LOGO_W } from './logo'

/** Flat HH mark. Inherits colour from `currentColor` unless `gradient` is set. */
export function LogoMark({
  size = 16,
  className = '',
  gradient = false,
  style,
  title,
}: {
  size?: number
  className?: string
  gradient?: boolean
  style?: CSSProperties
  title?: string
}) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
      height={size}
      width={(size * LOGO_W) / LOGO_H}
      className={`inline-block shrink-0 ${className}`}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {gradient && (
        <defs>
          <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6fe9a4" />
            <stop offset=".45" stopColor="#19C463" />
            <stop offset="1" stopColor="#08783F" />
          </linearGradient>
        </defs>
      )}
      <path d={LOGO_PATH} fill={gradient ? `url(#lg${id})` : 'currentColor'} />
    </svg>
  )
}
