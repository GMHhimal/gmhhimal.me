import { motion, useReducedMotion } from 'framer-motion'
import { personal } from '@/data/personal'
import { scrollToTarget } from '@/lib/motion'

const strengths = [
  { label: 'Creative development', color: '#c7ff3d' },
  { label: 'UI / UX & web design', color: '#68d4ff' },
  { label: '3D & animation', color: '#a88cff' },
  { label: 'Video editing & VFX', color: '#ff83d5' },
  { label: 'Unity & Unreal games', color: '#ffb877' },
]

export function Hero(_props: { ready?: boolean }) {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="reel-hero" aria-label="Introduction">
      <div className="reel-hero-noise" aria-hidden="true" />
      <div className="reel-hero-glow" aria-hidden="true" />
      <div className="reel-hero-inner">
        <div className="reel-hero-eyebrow">
          <span>CREATIVE DEVELOPER <span className="reel-hero-amp">&</span> VISUAL STORYTELLER</span>
          <span className="reel-hero-edition">2026 <span>—</span> SELECTED WORKS</span>
        </div>

        <div className="reel-word-wrap">
          <motion.h1
            className="reel-hero-word"
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="sr-only">Haritha Himal — Video Editor, Unity Game Developer and 3D Artist in Sri Lanka</span>
            <svg className="reel-word-art" viewBox="0 0 1600 330" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="reel-title-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d5ff76" />
                  <stop offset="48%" stopColor="#a8ff22" />
                  <stop offset="100%" stopColor="#5aaf15" />
                </linearGradient>
              </defs>
              <text className="reel-word-letters" x="800" y="263" textAnchor="middle" textLength="1440" lengthAdjust="spacing" fill="url(#reel-title-gradient)">PORTFOLIO</text>
            </svg>
          </motion.h1>
        </div>

        <motion.div
          className="reel-hero-photo"
          initial={reduceMotion ? false : { y: 90, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={personal.portraitCutout} alt={`Portrait of ${personal.shortName}`} fetchPriority="high" draggable={false} />
        </motion.div>

        <motion.div
          className="reel-hero-intro"
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <p className="reel-hello">Hi, I'm</p>
          <p className="reel-signature">{personal.shortName}</p>
          <div className="reel-summary">
            <div className="reel-summary-top"><span className="reel-summary-dot" /> A LITTLE ABOUT ME <span className="reel-summary-mark">✳</span></div>
            <p>{personal.statement}</p>
            <div className="reel-summary-actions">
              <button type="button" onClick={() => scrollToTarget('#showreel')}>Explore showreel <span aria-hidden="true">↗</span></button>
              <a href={personal.cvUrl} target="_blank" rel="noreferrer">View CV ↗</a>
            </div>
          </div>
        </motion.div>


        <motion.div
          className="reel-hero-skills"
          initial={reduceMotion ? false : { opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          <p className="reel-skills-label">WHAT I DO</p>
          {strengths.map((item, i) => (
            <div className="reel-skill" key={item.label}>
              <span className="reel-skill-spark" style={{ color: item.color, textShadow: `0 0 16px ${item.color}` }}>✦</span>
              <span>{item.label}</span>
              <span className="reel-skill-index">0{i + 1}</span>
            </div>
          ))}
        </motion.div>

        <div className="reel-hero-bottom">
          <span><span className="reel-live-dot" /> OPEN FOR SELECT PROJECTS</span>
          <button type="button" onClick={() => scrollToTarget('#showreel')}>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></button>
          <span>{personal.location.toUpperCase()}</span>
        </div>
      </div>
    </section>
  )
}
