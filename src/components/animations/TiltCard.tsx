import type { CSSProperties, ReactNode } from 'react'

/** Plain card container (pointer tilt removed). Keeps the old props so callers don't change. */
export function TiltCard({
  children,
  className,
  style,
  max: _max,
  ...rest
}: { children: ReactNode; className?: string; max?: number; style?: CSSProperties } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} style={style} {...rest}>
      {children}
    </div>
  )
}
