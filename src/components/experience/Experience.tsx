import { experience } from '@/data/experience'
import { SplitReveal } from '@/components/animations/SplitReveal'

/** Vertical timeline of roles, newest first. */
export function Experience() {
  return (
    <section id="journey" className="relative bg-mist py-24 md:py-32" aria-label="Experience">
      <div className="gutter mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)] lg:h-fit">
          <p className="label mb-5">Journey</p>
          <SplitReveal
            as="h2"
            className="heading text-[clamp(36px,4.8vw,76px)]"
            lines={['Experience']}
            lineClassName={(i) => (i === 2 ? 'text-green-800' : '')}
          />
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-ink-soft">
            {new Date().getFullYear() - 2018} years of client work, from Fiverr and Upwork briefs to annual reports for banks and broadcast graphics for TV.
          </p>
        </div>

        <ol className="xp-list relative pl-10 md:pl-16">
          {/* track + drawn line */}
          <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-line md:left-[19px]" />
          <span
            aria-hidden="true"
            className="xp-line absolute bottom-2 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-green via-green-600 to-green-800 shadow-[0_0_12px_rgba(25,196,99,.6)] md:left-[19px]"
          />
          {experience.map((x) => (
            <li key={x.company + x.role} className="xp-item is-active group relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-line bg-white transition-[border-color,transform] duration-500 group-[.is-active]:scale-110 group-[.is-active]:border-green md:-left-16 md:h-10 md:w-10"
              >
                <span className="h-2 w-2 rounded-full bg-line transition-colors duration-500 group-[.is-active]:bg-green md:h-3 md:w-3" />
              </span>
              <div className="xp-body rounded-[28px] border border-transparent p-0 transition-[background-color,border-color,box-shadow] duration-500 group-[.is-active]:border-line group-[.is-active]:bg-white group-[.is-active]:shadow-[0_30px_60px_-40px_rgba(7,17,11,.3)] md:p-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="num text-[14px] font-semibold text-green-800">{x.period}</span>
                  <span className="rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-semibold">{x.type}</span>
                </div>
                <h3 className="heading mt-3 text-[clamp(24px,2.4vw,34px)]">{x.role}</h3>
                <p className="mt-1 text-[16px] font-semibold text-ink-soft">{x.company}</p>
                <ul className="mt-4 grid gap-2 text-[16px] leading-relaxed text-ink-soft">
                  {x.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[11px] h-[5px] w-[5px] shrink-0 rounded-full bg-green" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
