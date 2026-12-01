import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AnimatePresence, motion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/lib/motion'
import { useInView, useIsMobile, useReducedMotion } from '@/lib/hooks'
import { skills, skillGroups } from '@/data/skills'
import { bowlTimeline } from '@/data/timeline'
import { fontsReady } from '@/components/three/coins'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { BowlScene } from './BowlScene'
import { PHASE, coinsLandedAt, groupIndexAt } from './bowlMath'

type Stage = 'drop' | 'lift' | 'orbit'

/**
 * THE GLASS BOWL — a ~450vh pinned scroll scene.
 * Skills fall in group by group, levitate, the glass dissolves from the rim down,
 * and the coins escape into orbit around the character.
 */
export default function SkillsBowl() {
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const mobile = useIsMobile()
  const reduced = useReducedMotion()
  const [stageRef, inView] = useInView<HTMLDivElement>('100px')
  const [texturesReady, setTexturesReady] = useState(false)
  const [ui, setUi] = useState({ caption: 0, group: -1, landed: 0, stage: 'drop' as Stage })

  useEffect(() => {
    fontsReady().then(() => setTexturesReady(true))
  }, [])

  useGSAP(
    () => {
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress
          progress.current = p
          let caption = 0
          bowlTimeline.forEach((n, i) => {
            if (p >= n.at) caption = i
          })
          const stage: Stage = p >= PHASE.final ? 'orbit' : p >= PHASE.levitate[0] ? 'lift' : 'drop'
          const next = { caption, group: groupIndexAt(p), landed: coinsLandedAt(p), stage }
          setUi((prev) =>
            prev.caption === next.caption && prev.group === next.group && prev.landed === next.landed && prev.stage === next.stage
              ? prev
              : next,
          )
        },
      })
      return () => st.kill()
    },
    { scope: section },
  )

  const note = bowlTimeline[ui.caption]

  return (
    <section id="skills" ref={section} className="relative" style={{ height: mobile ? '400vh' : '460vh' }} aria-label="Skills">
      <div ref={stageRef} className="sticky top-0 h-[100svh] w-full overflow-hidden bg-paper">
        <div className="absolute inset-0" aria-hidden="true">
          {texturesReady && (
            <Canvas
              dpr={[1, mobile ? 1.5 : 1.75]}
              camera={{ fov: mobile ? 44 : 34, near: 0.1, far: 80, position: [0, 3, 6] }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              frameloop={inView ? 'always' : 'never'}
            >
              <Suspense fallback={null}>
                <BowlScene progress={progress} mobile={mobile} reduced={reduced} />
              </Suspense>
            </Canvas>
          )}
        </div>

        {/* soft fade so overlay copy stays readable over the scene on phones */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-white via-white/80 to-transparent md:hidden" />

        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between gutter pb-8 pt-[calc(var(--nav-h)+20px)] md:pb-12">
          {/* headline */}
          <motion.div animate={{ opacity: ui.stage === 'drop' ? 1 : 0, y: ui.stage === 'drop' ? 0 : -30 }} transition={{ duration: 0.6 }}>
            <p className="label mb-4">Skills</p>
            <SplitReveal
              as="h2"
              mode="words"
              className="heading max-w-[11ch] text-[clamp(32px,4.6vw,72px)]"
              lines={["Everything I've learned,", 'one skill at a time.']}
            />
          </motion.div>

          {/* final headline */}
          <div className="absolute left-[var(--gutter)] top-1/2 -translate-y-1/2 max-md:top-[calc(var(--nav-h)+28px)] max-md:translate-y-0">
            <SplitReveal
              as="h3"
              mode="chars"
              trigger="manual"
              play={ui.stage === 'orbit'}
              className={`display text-[clamp(36px,4.8vw,84px)] transition-opacity duration-500 ${ui.stage === 'orbit' ? 'opacity-100' : 'opacity-0'}`}
              lineClassName={(i) => (i === 3 ? 'text-green-800' : '')}
              lines={['Design.', 'Code.', 'Motion.', 'Everything connects.']}
            />
          </div>

          {/* timeline caption + group progress */}
          <motion.div
            className="flex flex-col gap-3 md:max-w-[440px] md:gap-5"
            animate={{ opacity: ui.stage === 'orbit' ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative min-h-[84px] rounded-3xl border border-line bg-white/85 p-4 backdrop-blur md:min-h-[132px] md:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={note.year}
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="display num text-[28px] text-green-800 md:text-[56px]">{note.year}</p>
                  <p className="mt-1 text-[14px] leading-snug text-ink-soft md:mt-2 md:text-[15px]">{note.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div>
              <div className="mb-2.5 flex items-baseline justify-between text-[13px]">
                <span className="font-semibold">
                  {ui.group >= 0 ? skillGroups[Math.min(ui.group, skillGroups.length - 1)].caption : 'Scroll to fill the bowl'}
                </span>
                <span className="num text-ink-soft">
                  {ui.landed}/{skills.length}
                </span>
              </div>
              <ol className="flex flex-wrap gap-1.5">
                {skillGroups.map((g, i) => (
                  <li
                    key={g.id}
                    className={`rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors duration-300 ${
                      i < ui.group || ui.stage !== 'drop'
                        ? 'bg-ink text-white'
                        : i === ui.group
                          ? 'bg-green text-white'
                          : 'bg-mist text-ink-soft'
                    }`}
                  >
                    {g.id}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>

        {/* accessible equivalent of the 3D scene */}
        <ul className="sr-only">
          {skills.map((s) => (
            <li key={s.name}>
              {s.name} ({s.group})
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
