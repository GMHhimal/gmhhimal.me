import { useId, type CSSProperties } from 'react'
import { LOGO_H, LOGO_PATH, LOGO_W } from './logo'

/**
 * Lightweight 3D logo made of stacked SVG slices (CSS 3D, no WebGL).
 * Reads as a solid extruded mark when it turns. Use for small or many instances.
 *   spin: 'auto' (continuous), 'sway' (gentle back-and-forth), 'none'
 */
export function LogoStack({
  size = 96,
  depth = 0.22,
  spin = 'sway',
  className = '',
  style,
  rotateY = 0,
  rotateX = 0,
}: {
  size?: number
  /** extrusion depth as a fraction of the height */
  depth?: number
  spin?: 'auto' | 'sway' | 'none'
  className?: string
  style?: CSSProperties
  rotateY?: number
  rotateX?: number
}) {
  const id = useId().replace(/:/g, '')
  const w = (size * LOGO_W) / LOGO_H
  const layers = Math.max(8, Math.round(size * depth * 0.6))
  const d = size * depth
  const anim = spin === 'auto' ? 'logo-spin 7s linear infinite' : spin === 'sway' ? 'logo-sway 6s ease-in-out infinite' : undefined
  return (
    <div className={`relative ${className}`} style={{ width: w, height: size, perspective: size * 6, ...style }} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d', transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}
      >
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', animation: anim }}>
          {Array.from({ length: layers }).map((_, i) => {
            const t = i / (layers - 1) // 0 = back, 1 = front
            const z = -d / 2 + t * d
            const isFace = i === 0 || i === layers - 1
            return (
              <svg
                key={i}
                viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
                width={w}
                height={size}
                className="absolute inset-0"
                style={{ transform: `translateZ(${z}px)`, backfaceVisibility: 'visible' }}
              >
                {isFace && i === layers - 1 && (
                  <defs>
                    <linearGradient id={`f${id}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#8ff0b8" />
                      <stop offset=".38" stopColor="#19C463" />
                      <stop offset="1" stopColor="#0BAF57" />
                    </linearGradient>
                  </defs>
                )}
                <path
                  d={LOGO_PATH}
                  fill={i === layers - 1 ? `url(#f${id})` : i === 0 ? '#0BAF57' : `hsl(148 ${70 - t * 10}% ${22 + t * 12}%)`}
                />
              </svg>
            )
          })}
        </div>
      </div>
    </div>
  )
}
