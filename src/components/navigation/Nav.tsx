import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { personal } from '@/data/personal'
import { LogoMark } from '@/components/brand/LogoMark'
import { lockScroll, scrollToTarget } from '@/lib/motion'

const links = [
  { id: 'showreel', label: 'Showreel' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [onDark, setOnDark] = useState(true)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = scrollY
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = scrollY
        setScrolled(y > 40)
        setOnDark((document.getElementById('top')?.getBoundingClientRect().bottom ?? 0) > 95)
        setHidden(y > last && y > 400)
        last = y
        // page order differs from nav order, so pick the section whose top is closest above the line
        let best: { id: string; top: number } | null = null
        for (const l of links) {
          const el = document.getElementById(l.id)
          if (!el) continue
          const top = el.getBoundingClientRect().top
          if (top <= innerHeight * 0.4 && (!best || top > best.top)) best = { id: l.id, top }
        }
        setActive(best?.id ?? null)
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    lockScroll(open)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToTarget(`#${id}`), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
        style={{ paddingTop: 'max(12px, env(safe-area-inset-top, 0px))' }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-[1240px] items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 md:px-5 ${
            onDark && !open
              ? 'border-white/15 bg-[#111a10]/75 text-white shadow-[0_10px_40px_-20px_rgba(7,17,11,.25)] backdrop-blur-xl'
              : scrolled && !open
                ? 'border-line/80 bg-white/85 text-ink shadow-[0_10px_40px_-20px_rgba(7,17,11,.25)] backdrop-blur-xl'
                : 'border-transparent bg-transparent text-ink'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('top')
            }}
            className="heading flex items-center gap-2.5 text-[19px] tracking-tight"
            aria-label={`${personal.shortName}, back to top`}
          >
            <LogoMark size={22} gradient />
            {personal.shortName}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                  className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                    onDark && !open ? 'text-white/75 hover:text-lime-200' : active === l.id ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                  aria-current={active === l.id ? 'true' : undefined}
                >
                  {l.label}
                </a>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 rounded-full ${onDark && !open ? 'bg-white/15' : 'bg-mint'}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {personal.available && (
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  go('contact')
                }}
                className={`hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold sm:flex ${onDark && !open ? 'border-white/25 bg-white/10 text-white' : 'border-line bg-white text-ink'}`}
              >
                Available for projects
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
                </span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className="relative block h-3 w-4">
                <motion.span
                  className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-white"
                  animate={open ? { top: '50%', rotate: 45 } : { top: '0%', rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-[1.5px] rounded bg-white"
                  animate={open ? { bottom: '42%', rotate: -45, width: '100%' } : { bottom: '0%', rotate: 0, width: '60%' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-paper px-6 pb-10"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {links.map((l, i) => (
                <li key={l.id} className="mask">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.id)
                    }}
                    className="display block py-1 text-[13vw]"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="label mt-8">{personal.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
