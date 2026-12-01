import { services, type Service } from '@/data/services'
import { projectBySlug } from '@/data/projects'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { useCaseStudy } from '@/components/projects/caseStudyContext'
import { ServiceIcon } from './ServiceIcon'
import { personal } from '@/data/personal'

/**
 * Services travel out of 3D space into the foreground and stack, one per scroll step.
 * Desktop: pinned depth stack driven by GSAP. Mobile: CSS sticky stack.
 */
export function Services() {
  return (
    <section id="services" className="relative bg-mist py-24 md:py-32" aria-label="Services">
      <div className="gutter mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4">Services</p>
            <SplitReveal
              as="h2"
              className="heading text-[clamp(34px,4.4vw,64px)]"
              lines={['What I can do for you']}
            />
          </div>
          <p className="max-w-[42ch] text-[17px] leading-relaxed text-ink-soft">
            Video editing, Unity game development and 3D character modeling from Sri Lanka for clients worldwide. Explore a service, browse related work or order through Fiverr.
          </p>
        </div>
        <nav aria-label="Featured services" className="mt-8 flex flex-wrap gap-3">
          {['video', 'game', '3d'].map((id) => {
            const service = services.find((s) => s.id === id)!
            return <a key={id} href={service.pagePath} className="rounded-full border border-ink/20 bg-white px-5 py-3 text-[16px] font-semibold transition-colors hover:border-green hover:bg-mint">{service.title}</a>
          })}
          <a href={personal.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-3 text-[16px] font-semibold text-white hover:bg-green-800">Discuss on WhatsApp</a>
        </nav>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.id} className="min-w-0">
              <ServiceCard s={s} index={i} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ServiceCard({ s, index }: { s: Service; index: number }) {
  const { open } = useCaseStudy()
  return (
    <div className="group relative flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition-colors hover:border-green/60">
      <div className="relative flex items-start justify-between gap-6">
        <span className="num text-[14px] font-semibold text-ink-soft">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-ink">
          <ServiceIcon kind={s.icon} />
        </span>
      </div>
      <h3 className="heading relative mt-5 text-[22px]">{s.title}</h3>
      <p className="relative mt-2 text-[16px] leading-relaxed text-ink-soft">{s.description}</p>
      {s.pagePath && (
        <a href={s.pagePath} className="relative mt-4 text-[16px] font-semibold underline decoration-green decoration-2 underline-offset-4 hover:text-green-800">Explore {s.id === 'video' ? 'video editing' : s.id === 'game' ? 'Unity game development' : '3D modeling'}</a>
      )}
      <div className="relative mt-5 flex flex-wrap items-center gap-1.5">
        {s.tools.map((t) => (
          <span key={t} className="rounded-full bg-mist px-3 py-1 text-[12.5px] font-semibold">
            {t}
          </span>
        ))}
      </div>
      {s.projects.length > 0 && (
        <div className="relative mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-4 text-[13.5px] [&]:mt-5">
          <span className="text-ink-soft">Related work</span>
          {s.projects.map((slug) => {
            const p = projectBySlug(slug)
            if (!p) return null
            return (
              <button
                key={slug}
                type="button"
                onClick={() => open(slug, `svc-${s.id}`)}
                className="font-semibold underline decoration-green decoration-2 underline-offset-4 hover:text-green-800"
              >
                {p.title}
              </button>
            )
          })}
        </div>
      )}
      {s.gigUrl && (
        <a
          href={s.gigUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-4 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-green-800"
          aria-label={`View ${s.title} Fiverr gig`}
        >
          View Fiverr Gig
        </a>
      )}
    </div>
  )
}
