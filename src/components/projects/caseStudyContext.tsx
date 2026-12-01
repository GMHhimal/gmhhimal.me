import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface CaseState {
  slug: string | null
  source: string
  open: (slug: string, source: string) => void
  close: () => void
}

const Ctx = createContext<CaseState>({ slug: null, source: '', open: () => {}, close: () => {} })

export function CaseStudyProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null)
  const [source, setSource] = useState('')
  const open = useCallback((s: string, src: string) => {
    setSource(src)
    setSlug(s)
  }, [])
  const close = useCallback(() => setSlug(null), [])
  const value = useMemo(() => ({ slug, source, open, close }), [slug, source, open, close])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCaseStudy = () => useContext(Ctx)

/** Shared-element id so a thumbnail can morph into the case-study hero. */
export const coverLayoutId = (slug: string, source: string) => `cover-${slug}-${source}`
