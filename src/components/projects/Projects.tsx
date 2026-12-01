import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { projectBySlug, projects, showcase, type Project, type ProjectCategory } from '@/data/projects'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { coverLayoutId, useCaseStudy } from './caseStudyContext'
import { ProjectMedia } from './CoverArt'

const get = (slug: string) => projectBySlug(slug)!

export function Projects() {
  return (
    <section id="work" className="relative bg-paper pb-16 pt-16 md:pb-24 md:pt-24" aria-label="Selected work">
      <div className="gutter mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4">Work</p>
            <SplitReveal as="h2" className="display text-[clamp(44px,7vw,112px)]" lines={['Selected Work']} />
          </div>
          <p className="max-w-[36ch] pb-3 text-[17px] text-ink-soft">
            My latest game, a VR project in progress, interfaces, full-stack builds and motion. Click any project for details.
          </p>
        </div>

        <Cinematic project={get(showcase.cinematic)} />
        <StickyStory project={get(showcase.sticky)} />
        <Gallery items={showcase.gallery.map(get)} />
        <Floating items={showcase.floating.map(get)} />
        <Index />
      </div>
    </section>
  )
}

/* -------------------------------- shared -------------------------------- */

function Cover({ project, source, className = '', mediaClass = '' }: { project: Project; source: string; className?: string; mediaClass?: string }) {
  const { open, slug, source: openSource } = useCaseStudy()
  const id = coverLayoutId(project.slug, source)
  const isOpen = slug === project.slug && openSource === source
  return (
    <button
      type="button"
      onClick={() => open(project.slug, source)}
      className={`group block w-full text-left ${className}`}
      aria-label={`Open ${project.title} case study`}
    >
      {/* keep layout height while the shared element is in the modal */}
      <div className="relative h-full w-full">
        {!isOpen && (
          <motion.div layoutId={id} className="absolute inset-0 overflow-hidden rounded-[inherit] bg-mint" transition={{ type: 'spring', stiffness: 160, damping: 26 }}>
            <div className={`h-full w-full ${mediaClass}`}>
              <ProjectMedia project={project} />
            </div>
          </motion.div>
        )}
      </div>
    </button>
  )
}

function Meta({ project, light = false }: { project: Project; light?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-2 text-[14px] ${light ? 'text-white/75' : 'text-ink-soft'}`}>
      <span>{project.role}</span>
      <span>{project.tools.slice(0, 3).join(', ')}</span>
      {project.year && <span className="num">{project.year}</span>}
    </div>
  )
}

/* ----------------------------- 01 cinematic ----------------------------- */

function Cinematic({ project }: { project: Project }) {
  const { open } = useCaseStudy()
  return (
    <article className="mt-12 md:mt-16">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[16/10] lg:aspect-[21/10]">
        <div className="absolute inset-0 rounded-[32px]">
          <Cover project={project} source="cinematic" className="h-full rounded-[32px]" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-6 pt-24 md:p-10">
          <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-green">
            {project.status && <span className="rounded-full bg-green px-2.5 py-0.5 text-white">{project.status}</span>}
            {project.categories.join(' / ')}
          </p>
          <h3 className="display mt-2 text-[clamp(36px,6vw,96px)] text-white">{project.title}</h3>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="max-w-[48ch] text-[17px] text-white/85">{project.tagline}</p>
              <div className="mt-3">
                <Meta project={project} light />
              </div>
            </div>
            <div className="pointer-events-auto flex flex-wrap items-center gap-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/50 bg-ink/45 px-5 py-3 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-green"
                >
                  {link.label} ↗
                </a>
              ))}
              <button
                type="button"
                onClick={() => open(project.slug, 'cinematic')}
                className="rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-green hover:text-white"
              >
                View case study
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

/* --------------------------- 02 sticky + story --------------------------- */

function StickyStory({ project }: { project: Project }) {
  const { open } = useCaseStudy()
  return (
    <article className="mt-20 grid gap-10 md:mt-28 md:grid-cols-2 md:gap-16">
      <div className="md:sticky md:top-[calc(var(--nav-h)+24px)] md:h-fit">
        <div className="aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-square">
          <Cover project={project} source="sticky" className="h-full rounded-[28px]" />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-10 md:py-8">
        <div className="">
          <p className="label flex flex-wrap items-center gap-2">
            {project.status && <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] text-white">{project.status}</span>}
            {project.categories.join(' / ')}
          </p>
          <h3 className="display mt-3 text-[clamp(32px,4vw,60px)]">{project.title}</h3>
          <p className="mt-4 text-[19px] leading-relaxed text-ink-soft">{project.tagline}</p>
          <div className="mt-5">
            <Meta project={project} />
          </div>
        </div>
        {project.sections.slice(1, 5).map((s, i) => (
          <div key={s.heading} className="border-t border-line pt-6">
            <p className="num text-[13px] font-semibold text-green-800">{String(i + 1).padStart(2, '0')}</p>
            <h4 className="heading mt-2 text-[26px]">{s.heading}</h4>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{s.body}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => open(project.slug, 'sticky')}
            className="rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-green"
          >
            View case study
          </button>
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/15 px-5 py-3 text-[14px] font-semibold hover:bg-mint">
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

/* -------------------------- 03 draggable gallery ------------------------- */

function Gallery({ items }: { items: Project[] }) {
  const track = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const [limit, setLimit] = useState(0)
  const x = useMotionValue(0)
  const [progress, setProgress] = useState(0)
  const dragged = useRef(false)

  useEffect(() => {
    const measure = () => {
      if (!track.current || !wrap.current) return
      setLimit(Math.max(0, track.current.scrollWidth - wrap.current.clientWidth))
    }
    measure()
    addEventListener('resize', measure)
    return () => removeEventListener('resize', measure)
  }, [])
  useEffect(() => x.on('change', (v) => setProgress(limit ? -v / limit : 0)), [x, limit])

  const nudge = (dir: 1 | -1) => {
    const step = (wrap.current?.clientWidth ?? 600) * 0.6
    const target = Math.max(-limit, Math.min(0, x.get() - dir * step))
    animate(x, target, { type: 'spring', stiffness: 200, damping: 30 })
  }

  return (
    <article className="mt-20 md:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label">UI/UX and full stack · drag or use the arrows</p>
          <h3 className="display mt-3 text-[clamp(32px,4vw,60px)]">Interfaces</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-[3px] w-32 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div className="h-full origin-left bg-green" style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
          </div>
          <button type="button" onClick={() => nudge(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-mint" aria-label="Previous">
            ←
          </button>
          <button type="button" onClick={() => nudge(1)} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white hover:bg-green" aria-label="Next">
            →
          </button>
        </div>
      </div>
      <div ref={wrap} className="-mx-[var(--gutter)] mt-10 overflow-hidden px-[var(--gutter)]">
        <motion.div
          ref={track}
          className="flex w-max cursor-grab gap-5 active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.12}
          style={{ x }}
          onDragStart={() => (dragged.current = true)}
          onDragEnd={() => setTimeout(() => (dragged.current = false), 60)}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.stopPropagation()
              e.preventDefault()
            }
          }}
        >
          {items.map((p) => (
            <div key={p.slug} className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[34vw] xl:w-[440px]">
              <div className="aspect-[4/3] overflow-hidden rounded-[24px]">
                <Cover project={p} source="gallery" className="pointer-events-auto h-full rounded-[24px]" />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h4 className="heading text-[22px]">{p.title}</h4>
                <span className="text-[13px] text-ink-soft">{p.tools[0]}</span>
              </div>
              <p className="mt-1 text-[15px] text-ink-soft">{p.tagline}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </article>
  )
}

/* --------------------------- 04 floating cards --------------------------- */

function Floating({ items }: { items: Project[] }) {
  return (
    <article className="mt-20 md:mt-28">
      <div className="max-w-[640px]">
        <p className="label">Games, 3D, motion & graphics</p>
        <h3 className="display mt-3 text-[clamp(32px,4vw,60px)]">More work</h3>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {items.map((p) => (
          <div key={p.slug} className="rounded-[22px] border border-line bg-white p-2.5 transition-colors hover:border-green/60">
            <div className="aspect-[4/3] overflow-hidden rounded-[16px]">
              <Cover project={p} source="floating" className="h-full rounded-[16px]" />
            </div>
            <div className="px-1.5 pb-1.5 pt-3">
              <p className="text-[12.5px] font-semibold text-green-800">{p.categories[0]}</p>
              <h4 className="heading mt-1 text-[18px]">{p.title}</h4>
              <p className="mt-1 text-[14px] leading-snug text-ink-soft">{p.tagline}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

/* ---------------- index list with cursor-following preview ---------------- */

const filters: ('All' | ProjectCategory)[] = ['All', 'UI/UX', 'Full Stack Development', 'Web Development', '3D / Animation', 'Motion Graphics', 'Graphic Design', 'Game Development']

function Index() {
  const { open } = useCaseStudy()
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter])
  const available = useMemo(() => filters.filter((f) => f === 'All' || projects.some((p) => p.categories.includes(f))), [])

  return (
    <article className="mt-20 md:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h3 className="display text-[clamp(32px,4vw,60px)]">All projects</h3>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {available.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              type="button"
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${filter === f ? 'text-white' : 'text-ink-soft hover:text-ink'}`}
            >
              {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 border-t border-line">
        <AnimatePresence initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: i * 0.02 }}
              className="border-b border-line"
            >
              <button
                type="button"
                onClick={() => open(p.slug, 'index')}
                className="group grid w-full grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4 text-left md:grid-cols-[6rem_minmax(0,1.3fr)_minmax(0,1fr)_3rem] md:py-5"
              >
                <span className="block aspect-[4/3] overflow-hidden rounded-xl bg-mint">
                  <ProjectMedia project={p} />
                </span>
                <span className="min-w-0">
                  <span className="heading block text-[clamp(20px,2.4vw,32px)] transition-colors group-hover:text-green-800">{p.title}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
                    {p.status && <span className="rounded-full bg-mint px-2 py-0.5 font-semibold text-green-800">{p.status}</span>}
                    <span className="md:hidden">{p.categories[0]}</span>
                    <span className="hidden md:inline">{p.tagline}</span>
                  </span>
                </span>
                <span className="hidden text-[14px] text-ink-soft md:block">{p.categories.join(' / ')}</span>
                <span className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:-rotate-45 group-hover:border-green group-hover:bg-green group-hover:text-white" aria-hidden="true">
                  →
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

    </article>
  )
}
