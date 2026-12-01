import { createElement, type ReactNode } from 'react'

type Mode = 'chars' | 'words' | 'lines'

interface Props {
  lines: (string | ReactNode)[]
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  lineClassName?: string | ((i: number) => string)
  /** kept for API compatibility; text is no longer animated */
  mode?: Mode
  trigger?: 'scroll' | 'manual'
  play?: boolean
  delay?: number
  stagger?: number
  duration?: number
}

/**
 * Multi-line heading. Text renders immediately (no reveal animation) so visitors
 * can read everything as soon as the page loads.
 */
export function SplitReveal({ lines, as: Tag = 'div', className, lineClassName }: Props) {
  const children = lines.map((line, i) => {
    const lc = typeof lineClassName === 'function' ? lineClassName(i) : lineClassName
    return (
      <span key={i} className={`block ${lc ?? ''}`}>
        {line}
      </span>
    )
  })
  return createElement(Tag, { className }, children)
}
