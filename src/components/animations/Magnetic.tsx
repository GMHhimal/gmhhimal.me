import type { ReactNode } from 'react'

/** Plain wrapper (the magnetic pull effect was removed to keep the site calm). */
export function Magnetic({ children, className }: { children: ReactNode; strength?: number; className?: string }) {
  return <div className={`inline-block ${className ?? ''}`}>{children}</div>
}
