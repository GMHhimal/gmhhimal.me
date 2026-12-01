import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/hooks'
import { drawLogo } from '@/components/brand/logo'
import { LogoStack } from '@/components/brand/LogoStack'

/** Tiny playable game: tap/click to bounce the HH logo. Keep it in the air. */
export function OrbGame() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const state = useRef({ y: 40, vy: 0, x: 0.5, vx: 0.0025, playing: false, score: 0, rot: 0, vr: 0 })

  useEffect(() => {
    const c = canvas.current!
    const g = c.getContext('2d')!
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)
    const dpr = Math.min(2, devicePixelRatio)
    const resize = () => {
      c.width = c.clientWidth * dpr
      c.height = c.clientHeight * dpr
    }
    resize()
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const s = state.current
      const W = c.width
      const H = c.height
      const r = 16 * dpr
      if (s.playing) {
        s.vy += 0.35 * dpr
        s.y += s.vy
        s.x += s.vx
        if (s.x < 0.08 || s.x > 0.92) s.vx *= -1
        if (s.y > H - r) {
          s.playing = false
          s.y = H - r
          setBest((b) => Math.max(b, s.score))
        }
      } else {
        s.y += (H * 0.45 - s.y) * 0.05
      }
      g.clearRect(0, 0, W, H)
      // floor
      g.fillStyle = 'rgba(7,17,11,.08)'
      g.fillRect(0, H - 3 * dpr, W, 3 * dpr)
      // shadow
      const sh = 1 - Math.min(1, (H - s.y) / H)
      g.fillStyle = `rgba(7,17,11,${0.08 + sh * 0.12})`
      g.beginPath()
      g.ellipse(s.x * W, H - 4 * dpr, r * (0.6 + sh * 0.6), r * 0.25, 0, 0, Math.PI * 2)
      g.fill()
      // the HH logo, spinning a little with each hit
      s.rot += s.vr
      s.vr *= 0.985
      g.save()
      g.translate(s.x * W, s.y)
      g.rotate(s.rot)
      const grd = g.createLinearGradient(-r, -r, r, r)
      grd.addColorStop(0, '#8ff0b8')
      grd.addColorStop(0.45, '#19C463')
      grd.addColorStop(1, '#08783F')
      // extrusion: a few darker offset copies under the face
      for (let k = 4; k >= 1; k--) {
        g.fillStyle = `rgba(8,120,63,${0.35 + k * 0.1})`
        drawLogo(g, k * 0.9 * dpr, k * 0.9 * dpr, r * 2.2)
        g.fill()
      }
      g.fillStyle = grd
      drawLogo(g, 0, 0, r * 2.2)
      g.fill()
      g.restore()
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const hit = () => {
    const s = state.current
    if (!s.playing) {
      s.playing = true
      s.score = 0
      s.vx = (Math.random() - 0.5) * 0.012
    }
    s.vy = -9 * Math.min(2, devicePixelRatio)
    s.vr += (Math.random() - 0.5) * 0.18
    s.score += 1
    setScore(s.score)
  }

  return (
    <div className="relative h-full w-full">
      <canvas
        ref={canvas}
        className="h-full w-full cursor-pointer touch-manipulation"
        onPointerDown={(e) => {
          e.stopPropagation()
          hit()
        }}
        aria-label="Logo Bounce mini game. Press to bounce the logo."
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), hit())}
      />
      <div className="pointer-events-none absolute left-3 top-3 flex gap-3 text-[12px] font-semibold">
        <span className="num rounded-full bg-white px-2.5 py-1">Score {score}</span>
        <span className="num rounded-full bg-mint px-2.5 py-1">Best {best}</span>
      </div>
    </div>
  )
}

/** Particles flowing through a curl-ish field; the cursor pushes them. */
export function FlowField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const c = canvas.current!
    const g = c.getContext('2d')!
    const dpr = Math.min(2, devicePixelRatio)
    c.width = c.clientWidth * dpr
    c.height = c.clientHeight * dpr
    const N = 380
    const pts = Array.from({ length: N }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height }))
    const mouse = { x: -999, y: -999 }
    let hovering = false
    let warm = 120 // draw a still frame on load, then animate only on hover
    const onEnter = () => (hovering = true)
    const onLeave = () => (hovering = false)
    c.addEventListener('pointerenter', onEnter)
    c.addEventListener('pointerleave', onLeave)
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) * dpr
      mouse.y = (e.clientY - r.top) * dpr
    }
    c.addEventListener('pointermove', onMove)
    let raf = 0
    let t = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)
    g.fillStyle = '#F7FAF8'
    g.fillRect(0, 0, c.width, c.height)
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible || reduced || (!hovering && warm-- <= 0)) return
      t += 0.004
      g.fillStyle = 'rgba(247,250,248,.08)'
      g.fillRect(0, 0, c.width, c.height)
      g.fillStyle = '#0BAF57'
      for (const p of pts) {
        const a = Math.sin(p.x * 0.004 + t) * 2 + Math.cos(p.y * 0.005 - t) * 2
        let vx = Math.cos(a) * 1.4 * dpr
        let vy = Math.sin(a) * 1.4 * dpr
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 9000 * dpr * dpr) {
          vx += (dx / Math.sqrt(d2)) * 3
          vy += (dy / Math.sqrt(d2)) * 3
        }
        p.x += vx
        p.y += vy
        if (p.x < 0 || p.x > c.width || p.y < 0 || p.y > c.height) {
          p.x = Math.random() * c.width
          p.y = Math.random() * c.height
        }
        g.fillRect(p.x, p.y, 1.6 * dpr, 1.6 * dpr)
      }
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      c.removeEventListener('pointermove', onMove)
      c.removeEventListener('pointerenter', onEnter)
      c.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])
  return <canvas ref={canvas} className="h-full w-full" aria-label="Generative flow field" />
}

/** The 3D HH logo, spun by dragging (with inertia). */
export function SpinCube() {
  const [rot, setRot] = useState({ x: -12, y: 30 })
  const last = useRef<{ x: number; y: number } | null>(null)
  const vel = useRef({ x: 0, y: 0 })
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const coast = () => {
    vel.current.x *= 0.94
    vel.current.y *= 0.94
    setRot((r) => ({ x: Math.max(-60, Math.min(60, r.x + vel.current.x)), y: r.y + vel.current.y }))
    if (Math.abs(vel.current.x) + Math.abs(vel.current.y) > 0.05) raf.current = requestAnimationFrame(coast)
  }
  return (
    <div
      className="grid h-full w-full cursor-grab touch-none place-items-center active:cursor-grabbing"
      onPointerDown={(e) => {
        e.stopPropagation()
        cancelAnimationFrame(raf.current)
        last.current = { x: e.clientX, y: e.clientY }
        ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!last.current) return
        const dx = e.clientX - last.current.x
        const dy = e.clientY - last.current.y
        last.current = { x: e.clientX, y: e.clientY }
        vel.current = { x: -dy * 0.6, y: dx * 0.8 }
        setRot((r) => ({ x: Math.max(-60, Math.min(60, r.x - dy * 0.6)), y: r.y + dx * 0.8 }))
      }}
      onPointerUp={() => {
        last.current = null
        raf.current = requestAnimationFrame(coast)
      }}
    >
      <LogoStack size={120} spin="none" depth={0.3} rotateX={rot.x} rotateY={rot.y} />
    </div>
  )
}

export function KineticType() {
  return (
    <div className="group/k grid h-full w-full place-items-center overflow-hidden bg-ink">
      <p className="display flex text-[64px] text-white" aria-label="Move">
        {'MOVE'.split('').map((ch, i) => (
          <span key={i} className="inline-block animate-[kinetic_1.6s_cubic-bezier(.65,0,.35,1)_infinite] [animation-play-state:paused] group-hover/k:[animation-play-state:running]" style={{ animationDelay: `${i * 0.12}s` }}>
            {ch}
          </span>
        ))}
      </p>
      <style>{`@keyframes kinetic { 0%,100% { transform: translateY(0) scaleY(1); color: #fff } 40% { transform: translateY(-18px) scaleY(1.25); color: #19C463 } 60% { transform: translateY(4px) scaleY(.85) } }`}</style>
    </div>
  )
}

export function UiToggle() {
  const [on, setOn] = useState(true)
  return (
    <div className="grid h-full w-full place-items-center bg-mist">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => setOn((v) => !v)}
        className={`flex h-16 w-32 items-center rounded-full p-2 transition-colors duration-500 ${on ? 'justify-end bg-green' : 'justify-start bg-ink/15'}`}
        aria-label="Example switch"
      >
        <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 26 }} className="h-12 w-12 rounded-full bg-white shadow-md" />
      </button>
    </div>
  )
}

export function RgbSplit() {
  return (
    <div className="group grid h-full w-full place-items-center overflow-hidden bg-ink">
      <p className="display relative text-[56px] text-white">
        <span className="absolute inset-0 text-[#ff3b6b] opacity-0 mix-blend-screen transition-all duration-200 group-hover:-translate-x-1.5 group-hover:opacity-80" aria-hidden="true">
          GLITCH
        </span>
        <span className="absolute inset-0 text-green opacity-0 mix-blend-screen transition-all duration-200 group-hover:translate-x-1.5 group-hover:opacity-80" aria-hidden="true">
          GLITCH
        </span>
        <span className="relative">GLITCH</span>
      </p>
    </div>
  )
}
