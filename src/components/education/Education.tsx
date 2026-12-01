import { education, volunteering } from '@/data/education'
import { personal } from '@/data/personal'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { TiltCard } from '@/components/animations/TiltCard'
import { LogoStack } from '@/components/brand/LogoStack'

/** Compact education block with a diploma card. */
export function Education() {
  const degree = education[0]
  return (
    <section className="relative bg-paper py-24 md:py-32" aria-label="Education">
      <div className="gutter mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
        <div className="order-2 min-w-0 lg:order-1" style={{ perspective: 1200 }}>
          <TiltCard
            max={12}
            className="relative mx-auto aspect-[1.414/1] w-full max-w-[560px] rounded-[22px] border border-line bg-white p-[6%] shadow-[0_60px_90px_-50px_rgba(7,17,11,.45)]"
          >
            <div className="absolute inset-3 rounded-[16px] border border-dashed border-green/40" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold text-ink-soft">Sri Lanka Institute of Information Technology</p>
                <p className="heading mt-3 text-[clamp(20px,2.4vw,32px)]">{degree.title}</p>
                <p className="mt-1 text-[15px] font-semibold text-green-800">{degree.detail.replace('.', '')}</p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-semibold">{personal.fullName}</p>
                  <p className="num text-[13px] text-ink-soft">{degree.period}</p>
                </div>
                <LogoStack size={64} spin="none" rotateY={-24} depth={0.28} />
              </div>
            </div>
          </TiltCard>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <p className="label mb-5">Education</p>
          <SplitReveal as="h2" className="heading text-[clamp(32px,4vw,60px)]" lines={['Trained in Interactive Media.']} />
          <ol className="mt-10 grid gap-0 border-t border-line">
            {education.map((e) => (
              <li key={e.title} className="grid gap-1 border-b border-line py-5 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
                <span className="num text-[14px] text-ink-soft">{e.period}</span>
                <span>
                  <span className="block text-[17px] font-semibold">{e.title}</span>
                  <span className="block text-[15px] text-ink-soft">
                    {e.school}. {e.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <p className="label">Volunteering</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {volunteering.map((v) => (
                <li key={v} className="rounded-full bg-mist px-3.5 py-1.5 text-[14px] font-medium">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <style>{`@keyframes diploma { 0%,100% { translate: 0 0 } 50% { translate: 0 -10px } }`}</style>
    </section>
  )
}
