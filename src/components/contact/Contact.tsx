import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollTrigger } from '@/lib/motion'
import { useInView, useIsMobile, useReducedMotion } from '@/lib/hooks'
import { personal } from '@/data/personal'
import { fontsReady } from '@/components/three/coins'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Magnetic } from '@/components/animations/Magnetic'
import { LogoMark } from '@/components/brand/LogoMark'
import { ContactScene } from './ContactScene'

/**
 * Contact: the 3D character waves while the last skill coins fade out of orbit.
 */
export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const mobile = useIsMobile()
  const reduced = useReducedMotion()
  const [stageRef, inView] = useInView<HTMLDivElement>('100px')
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fontsReady().then(() => setReady(true))
  }, [])

  // the 3D character's coins fade as you scroll through the section
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'bottom bottom',
      onUpdate: (s) => (progress.current = s.progress),
    })
    return () => st.kill()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const r = document.createRange()
      const el = document.getElementById('contact-email')
      if (el) {
        r.selectNodeContents(el)
        getSelection()?.removeAllRanges()
        getSelection()?.addRange(r)
      }
    }
  }

  return (
    <section id="contact" ref={root} className="relative" aria-label="Contact">
      <div ref={stageRef} className="relative overflow-hidden bg-paper md:min-h-[90svh]">
        <div className="absolute inset-y-0 right-0 hidden w-[44%] md:block" aria-hidden="true">
          {ready && !mobile && (
            <Canvas dpr={[1, 1.5]} camera={{ fov: 32, position: [0, 2.5, 9.5] }} frameloop={inView ? 'always' : 'never'}>
              <Suspense fallback={null}>
                <ContactScene progress={progress} reduced={reduced} />
              </Suspense>
            </Canvas>
          )}
        </div>

        <div className="gutter relative z-10 mx-auto flex max-w-[1400px] flex-col justify-center py-24 md:min-h-[90svh]">
          <div className="max-w-[900px]">
            <p className="label mb-6">Contact</p>
            <SplitReveal
              as="h2"
              mode="chars"
              className="display text-[clamp(44px,5.6vw,96px)]"
              lines={['Have an idea?', "Let's make it move."]}
              lineClassName={(i) => (i === 1 ? 'text-green-800' : '')}
            />
            <p className="mt-7 max-w-[42ch] text-[19px] leading-relaxed text-ink-soft">
              Need video editing, a Unity game prototype or a 3D character? Send your brief on WhatsApp or order a service on Fiverr.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <div className="relative h-[68px] w-[272px]">
                <StartButton />
              </div>
              <div className="flex items-center gap-3">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={copy}
                    className="rounded-full border border-ink/15 bg-white px-6 py-4 text-[15px] font-semibold transition-colors hover:border-green hover:bg-mint"
                  >
                    {copied ? 'Email copied' : 'Copy email'}
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-[auto_1fr] sm:gap-12">
              <div>
                <p className="label">Email</p>
                <a id="contact-email" href={`mailto:${personal.email}`} className="mt-1 block select-all text-[18px] font-semibold hover:text-green-800">
                  {personal.email}
                </a>
                <p className="label mt-5">WhatsApp</p>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[18px] font-semibold text-green-800 hover:underline"
                >
                  Chat on WhatsApp · {personal.phoneDisplay}
                </a>
                <a href={personal.fiverrUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full border border-ink/20 bg-white px-5 py-3 text-[16px] font-semibold hover:border-green">View my Fiverr services</a>
              </div>
              <ul className="flex flex-wrap items-end gap-x-6 gap-y-2">
                {personal.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-[16px] font-semibold">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">
                        {s.label}
                      </span>
                      <span className="text-green-800 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Primary call to action. */
function StartButton() {
  const ref = useRef<HTMLAnchorElement>(null)

  return (
    <>
      <a
        ref={ref}
        href={personal.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ct-btn absolute inset-0 flex items-center transition-[filter] hover:brightness-105 justify-center gap-3 overflow-hidden rounded-full shadow-[0_24px_50px_-20px_rgba(11,175,87,.7)]"
        style={{ background: 'linear-gradient(120deg, #3fdc86 0%, #19C463 45%, #0BAF57 75%, #08783F 100%)' }}
      >
        <LogoMark size={20} className="relative text-white" />
        <span className="ct-orb-label relative whitespace-nowrap text-[16px] font-semibold text-white">Chat on WhatsApp</span>
      </a>
    </>
  )
}
