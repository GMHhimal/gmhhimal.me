import type { ReactNode } from 'react'
import { labItems, type LabKind } from '@/data/lab'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { FlowField, KineticType, OrbGame, RgbSplit, SpinCube, UiToggle } from './Toys'

const toys: Record<LabKind, () => ReactNode> = {
  'orb-game': () => <OrbGame />,
  'flow-field': () => <FlowField />,
  cube: () => <SpinCube />,
  'type-motion': () => <KineticType />,
  'ui-toggle': () => <UiToggle />,
  'vfx-glitch': () => <RgbSplit />,
}

/** THE LAB: small playable experiments in a simple grid. */
export function Lab() {

  return (
    <section id="lab" className="relative bg-paper py-24 md:py-32" aria-label="The Lab">
      <div className="gutter mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-5">Playground</p>
            <SplitReveal as="h2" className="display text-[clamp(40px,6vw,96px)]" lines={['The Lab']} />
          </div>
          <p className="max-w-[38ch] pb-4 text-[17px] text-ink-soft">
            Motion tests, small games, creative coding and UI ideas. Each card is playable.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {labItems.map((it) => (
            <div key={it.title}>
              <figure className="relative overflow-hidden rounded-[22px] border border-line bg-white p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-[18px] bg-mist">
                  {it.media ? <video src={it.media} autoPlay muted loop playsInline className="h-full w-full object-cover" /> : toys[it.kind]()}
                </div>
                <figcaption className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-3">
                  <span className="font-semibold">{it.title}</span>
                  <span className="text-[12.5px] text-ink-soft">{it.note}</span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
