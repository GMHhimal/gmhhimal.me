import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectBySlug, projects } from '@/data/projects'
import { lockScroll } from '@/lib/motion'
import { coverLayoutId, useCaseStudy } from './caseStudyContext'
import { ProjectMedia } from './CoverArt'

/** Full-screen case study. The clicked thumbnail morphs into the hero (shared layout). */
export function CaseStudy() {
  const { slug, source, close, open } = useCaseStudy()
  const project = slug ? projectBySlug(slug) : undefined
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    lockScroll(true)
    const prev = document.activeElement as HTMLElement | null
    setTimeout(() => closeBtn.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
      lockScroll(false)
      prev?.focus?.()
    }
  }, [project, close])

  const idx = project ? projects.findIndex((p) => p.slug === project.slug) : -1
  const next = idx >= 0 ? projects[(idx + 1) % projects.length] : undefined

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case"
          className="fixed inset-0 z-[80]"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.25 } }}
        >
          <motion.div
            className="absolute inset-0 bg-paper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <div ref={panel} className="relative h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
            <div className="gutter mx-auto max-w-[1300px] pb-24 pt-5">
              <div className="sticky top-3 z-10 flex justify-end">
                <button
                  ref={closeBtn}
                  type="button"
                  onClick={close}
                  className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-white"
                >
                  Close
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <motion.div
                layoutId={coverLayoutId(project.slug, source)}
                className="mt-4 aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-mint md:aspect-[21/9]"
                transition={{ type: 'spring', stiffness: 160, damping: 26 }}
              >
                <ProjectMedia project={project} priority />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <div className="min-w-0">
                    <p className="label">{project.categories.join(' / ')}</p>
                    <h2 className="display mt-3 text-[clamp(40px,6vw,96px)]">{project.title}</h2>
                    <p className="mt-5 max-w-[50ch] text-[19px] leading-relaxed text-ink-soft">{project.tagline}</p>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end border-t border-line pt-6 text-[15px]">
                    <div>
                      <dt className="label">Role</dt>
                      <dd className="mt-1 font-semibold">{project.role}</dd>
                    </div>
                    {project.year && (
                      <div>
                        <dt className="label">Year</dt>
                        <dd className="num mt-1 font-semibold">{project.year}</dd>
                      </div>
                    )}
                    <div className="col-span-2">
                      <dt className="label">Tools</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {project.tools.map((t) => (
                          <span key={t} className="rounded-full bg-mist px-3 py-1 text-[13px] font-semibold">
                            {t}
                          </span>
                        ))}
                      </dd>
                    </div>
                    {project.links.length > 0 && (
                      <div className="col-span-2 flex flex-wrap gap-2">
                        {project.links.map((l) => (
                          <a
                            key={l.href + l.label}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-ink/15 px-4 py-2 text-[14px] font-semibold hover:border-green hover:bg-mint"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </dl>
                </div>

                {project.draft && (
                  <p className="mt-10 rounded-2xl bg-mist px-5 py-4 text-[14px] text-ink-soft">
                    Draft case study written from the CV. Replace the copy in <code className="font-semibold">src/data/projects.ts</code> and add
                    media under <code className="font-semibold">public/projects/{project.slug}/</code>.
                  </p>
                )}

                <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
                  {project.sections.map((s, i) => (
                    <section key={s.heading} className="min-w-0 border-t border-line pt-6">
                      <p className="num text-[13px] font-semibold text-green-800">{String(i + 1).padStart(2, '0')}</p>
                      <h3 className="heading mt-2 text-[28px]">{s.heading}</h3>
                      <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft">{s.body}</p>
                    </section>
                  ))}
                </div>

                {next && (
                  <button
                    type="button"
                    onClick={() => {
                      panel.current?.scrollTo({ top: 0 })
                      open(next.slug, 'case-next')
                    }}
                    className="group mt-24 flex w-full items-end justify-between gap-6 border-t border-line pt-8 text-left"
                    data-cursor-label="Next"
                  >
                    <span>
                      <span className="label">Next project</span>
                      <span className="display mt-2 block text-[clamp(32px,5vw,72px)] transition-colors group-hover:text-green-800">
                        {next.title}
                      </span>
                    </span>
                    <span className="mb-3 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-green text-white transition-transform group-hover:rotate-[-45deg]">
                      →
                    </span>
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
