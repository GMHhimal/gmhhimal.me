/** Static number (the count-up animation was removed). */
export function Counter({ to, suffix = '', className }: { to: number; suffix?: string; className?: string }) {
  return (
    <span className={`num ${className ?? ''}`}>
      {to}
      {suffix}
    </span>
  )
}
