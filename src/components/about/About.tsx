import { lazy, Suspense, useRef } from 'react'
import { personal } from '@/data/personal'
import { skills } from '@/data/skills'
import { experience } from '@/data/experience'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Counter } from '@/components/animations/Counter'
import { LogoMark } from '@/components/brand/LogoMark'
import { LogoStack } from '@/components/brand/LogoStack'

const Logo3D = lazy(() => import('@/components/brand/Logo3D'))

const worlds = [
  { label: 'Design', pos: 'left-0 top-[6%]' },
  { label: 'Code', pos: 'right-0 top-[18%]' },
  { label: 'Motion', pos: 'left-[2%] bottom-[22%]' },
  { label: '3D', pos: 'right-[4%] bottom-[8%]' },
]
export function About() {
  const root = useRef<HTMLElement>(null)
  const yearsIn3D = new Date().getFullYear() - 2018

  return (
    <section id="about" ref={root} className="relative bg-paper" aria-label="About">
      <div className="gutter mx-auto flex max-w-[1400px] items-center py-24 md:py-32">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <p className="label mb-5">About</p>
            <SplitReveal
              as="h2"
              mode="words"
              className="heading text-[clamp(38px,5.6vw,88px)]"
              lineClassName={(i) => (i === 1 ? 'text-green-800' : '')}
              lines={personal.about.headline}
            />

            <ul className="ab-frags mt-9 flex max-w-[640px] flex-wrap gap-2.5" aria-label="What I do">
              {personal.about.fragments.map((f, i) => (
                <li
                  key={f}
                  className={`ab-frag rounded-full border px-4 py-2 text-[15px] font-semibold will-change-transform ${
                    i % 4 === 0 ? 'border-green bg-green text-white' : i % 4 === 2 ? 'border-ink bg-ink text-white' : 'border-line bg-white'
                  }`}
                >
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-9 grid max-w-[640px] gap-4 text-[17px] leading-relaxed text-ink-soft">
              {personal.about.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <dl className="mt-10 grid max-w-[560px] grid-cols-3 gap-6 border-t border-line pt-7">
              <div>
                <dt className="label">Years in 3D</dt>
                <dd className="display mt-2 text-[clamp(32px,4vw,52px)]">
                  <Counter to={yearsIn3D} suffix="+" />
                </dd>
              </div>
              <div>
                <dt className="label">Tools & skills</dt>
                <dd className="display mt-2 text-[clamp(32px,4vw,52px)]">
                  <Counter to={skills.length} />
                </dd>
              </div>
              <div>
                <dt className="label">Roles since 2018</dt>
                <dd className="display mt-2 text-[clamp(32px,4vw,52px)]">
                  <Counter to={experience.length} />
                </dd>
              </div>
            </dl>
          </div>

          <figure className="relative mx-auto w-full max-w-[480px]" aria-label="The HH logo joining design, code, motion and 3D">
            <div className="ab-worlds relative aspect-square">
              {/* the HH logo in 3D, with the four disciplines it joins */}
              <div className="ab-core absolute inset-[10%]">
                <Suspense fallback={<LogoStack size={220} className="mx-auto mt-[12%]" />}>
                  <Logo3D className="h-full w-full" />
                </Suspense>
              </div>
              {worlds.map((w, i) => (
                <span
                  key={w.label}
                  className={`ab-world absolute flex items-center gap-2 rounded-full border border-line bg-white/90 px-4 py-2 text-[15px] font-semibold shadow-[0_14px_30px_-16px_rgba(7,17,11,.3)] backdrop-blur ${w.pos}`}
                >
                  <span className="num text-[12px] text-green-800">{String(i + 1).padStart(2, '0')}</span>
                  {w.label}
                </span>
              ))}
            </div>
            <figcaption className="glass relative mx-auto mt-8 flex w-fit items-center justify-between gap-8 rounded-2xl px-5 py-4 text-[14px]">
              <span>
                <span className="block font-semibold">Interactive Media, SLIIT</span>
                <span className="text-ink-soft">BSc (Hons) IT · Class of 2026</span>
              </span>
              <LogoMark size={26} gradient />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
