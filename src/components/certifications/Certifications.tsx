import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { certifications, type Certification } from '@/data/education'
import { LogoStack } from '@/components/brand/LogoStack'

/** Horizontal certificate strip. Clicking a card expands it (shared layout transition). */
export function Certifications() {
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section className="relative bg-paper pb-24 md:pb-32" aria-label="Certifications">
      <div className="gutter mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between gap-6 border-t border-line pt-10">
          <h2 className="heading text-[clamp(28px,3vw,44px)]">Certifications</h2>
          <p className="text-[14px] text-ink-soft">Scroll sideways · click to expand</p>
        </div>
      </div>
      <ul className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-6 lg:mx-auto lg:max-w-[1400px]" style={{ scrollPaddingInline: 'var(--gutter)' }} data-lenis-prevent-horizontal>
        {certifications.map((c, i) => (
          <li key={c.title} className="w-[78vw] shrink-0 snap-start sm:w-[360px]">
            <motion.button
              layoutId={`cert-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className="group relative flex h-[230px] w-full flex-col justify-between overflow-hidden rounded-[26px] border border-line bg-white p-6 text-left transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(7,17,11,.4)]"
              style={{ borderRadius: 26 }}
            >
              <CertFace c={c} />
            </motion.button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active !== null && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close certificate" className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              layoutId={`cert-${active}`}
              role="dialog"
              aria-modal="true"
              aria-label={certifications[active].title}
              className="relative flex w-full max-w-[640px] flex-col gap-8 overflow-hidden bg-white p-8 md:p-10"
              style={{ borderRadius: 32 }}
            >
              <CertFace c={certifications[active]} large />
              <p className="text-[17px] leading-relaxed text-ink-soft">{certifications[active].detail}</p>
              <div className="flex flex-wrap gap-3">
                {certifications[active].href && (
                  <a
                    href={certifications[active].href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white hover:bg-green"
                  >
                    Verify certificate ↗
                  </a>
                )}
                <button type="button" onClick={() => setActive(null)} className="rounded-full border border-ink/15 px-5 py-3 text-[14px] font-semibold" autoFocus>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function CertFace({ c, large = false }: { c: Certification; large?: boolean }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-semibold text-green-800">{c.issuer}</span>
        <span className="shrink-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]" aria-hidden="true"><LogoStack size={34} spin="none" depth={0.3} /></span>
      </div>
      <div>
        <p className={`heading ${large ? 'text-[clamp(28px,4vw,44px)]' : 'text-[22px]'}`}>{c.title}</p>
        {c.date && <p className="num mt-2 text-[13px] text-ink-soft">{c.date}</p>}
      </div>
    </>
  )
}
