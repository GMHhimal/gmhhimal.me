import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { longFormClips, shortFormClips, type Clip } from '@/data/showreel'

function ClipCard({ clip, index, vertical, onPlay }: { clip: Clip; index: number; vertical: boolean; onPlay: (clip: Clip) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hasVideo = Boolean(clip.video)
  const reduceMotion = useReducedMotion()

  function onEnter() {
    if (!reduceMotion && hasVideo) videoRef.current?.play().catch(() => undefined)
  }
  function onLeave() {
    videoRef.current?.pause()
    if (videoRef.current) videoRef.current.currentTime = 0
  }

  return (
    <article className={`reel-clip-item ${vertical ? 'reel-clip-vertical' : 'reel-clip-wide'}`}>
      {hasVideo ? (
        <button
          className="reel-clip-clickable"
          type="button"
          onClick={() => onPlay(clip)}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          onFocus={onEnter}
          onBlur={onLeave}
          aria-label={`Play ${clip.title}`}
        >
          <video ref={videoRef} className={clip.fit === 'contain' ? 'reel-clip-contain' : undefined} src={clip.video} poster={clip.poster} muted loop playsInline preload="none" aria-hidden="true" />
          <span className="reel-clip-play" aria-hidden="true">▶</span>
          <span className="reel-clip-video-indicator">PLAY FILM ↗</span>
        </button>
      ) : (
        <div className="reel-clip-placeholder" style={{ '--clip-accent': clip.accent } as CSSProperties}>
          <div className="reel-placeholder-grain" aria-hidden="true" />
          <div className="reel-placeholder-ring" aria-hidden="true" />
          <div className="reel-placeholder-topline"><span>H/H</span><span>SHOWREEL / {String(index + 1).padStart(2, '0')}</span></div>
          <div className="reel-placeholder-center"><span className="reel-placeholder-asterisk">✳</span><strong>{vertical ? '9:16' : '16:9'}</strong><span>YOUR NEXT FILM GOES HERE</span></div>
          <div className="reel-placeholder-bottomline"><span>VIDEO SLOT</span><span>↗</span></div>
        </div>
      )}
      <div className="reel-clip-details">
        <div><p>{clip.subtitle}</p><h3>{clip.title}</h3></div>
        <span className="reel-clip-number">{String(index + 1).padStart(2, '0')} / 0{vertical ? shortFormClips.length : longFormClips.length}</span>
      </div>
    </article>
  )
}

function VideoLightbox({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) { if (event.key === 'Escape') onClose() }
    addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', onKeyDown); document.body.style.overflow = original }
  }, [onClose])

  return (
    <motion.div
      className="reel-lightbox" role="dialog" aria-modal="true" aria-label={`${clip.title} video player`}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <button ref={closeRef} type="button" className="reel-lightbox-close" onClick={onClose}>CLOSE ✕</button>
      <div className="reel-lightbox-player">
        <video key={clip.id} src={clip.video} poster={clip.poster} controls autoPlay playsInline preload="metadata" />
        <p>{clip.title}</p>
      </div>
    </motion.div>
  )
}

export function Showreel() {
  const [activeClip, setActiveClip] = useState<Clip | null>(null)
  const shortTrack = useRef<HTMLDivElement>(null)
  const hasClips = [...shortFormClips, ...longFormClips].some((clip) => Boolean(clip.video))

  function slide(direction: -1 | 1) {
    const track = shortTrack.current
    if (!track) return
    const card = track.querySelector('.reel-clip-item')
    const distance = (card?.getBoundingClientRect().width ?? 250) + 20
    track.scrollBy({ left: distance * direction, behavior: 'smooth' })
  }

  return (
    <section id="showreel" className="reel-showcase" aria-label="Motion and video portfolio">
      <div className="reel-arch" aria-hidden="true" />
      <div className="reel-showcase-inner">
        <div className="reel-section-heading">
          <p className="reel-section-overline"><span className="reel-overline-square" /> THE CREATIVE CUT / 001</p>
          <div className="reel-heading-row"><h2>Motion in <em>every frame.</em></h2><p>A gallery for my video edits, animation and visual storytelling — from the fastest vertical cuts to full-length films.</p></div>
        </div>

        <div className="reel-gallery-heading">
          <div><span className="reel-gallery-index">01 / 02</span><h3>Short-form <span>content.</span></h3><p>Made for the scroll. Built to leave an impression.</p></div>
          <div className="reel-gallery-actions">
            <button type="button" onClick={() => slide(-1)} aria-label="Scroll short-form videos left">←</button>
            <button type="button" onClick={() => slide(1)} aria-label="Scroll short-form videos right">→</button>
          </div>
        </div>
        <div className="reel-short-viewport" ref={shortTrack} tabIndex={0} aria-label="Short-form video gallery">
          {shortFormClips.map((clip, index) => <ClipCard key={clip.id} clip={clip} index={index} vertical onPlay={setActiveClip} />)}
        </div>

        <div className="reel-section-rule" />
        <div className="reel-gallery-heading reel-wide-heading">
          <div><span className="reel-gallery-index">02 / 02</span><h3>Long-form <span>content.</span></h3><p>Bigger stories, thoughtful cuts, a little more room to breathe.</p></div>
          <span className="reel-wide-caption">SELECTED PROJECTS / 16:9</span>
        </div>
        <div className="reel-long-grid">
          {longFormClips.map((clip, index) => <ClipCard key={clip.id} clip={clip} index={index} vertical={false} onPlay={setActiveClip} />)}
        </div>

        <div className="reel-showcase-footer">
          <span className="reel-showcase-footer-mark">✳</span>
          <p>{hasClips ? 'Have a project in mind? Let’s make something worth watching.' : 'New video work will appear here soon. Meanwhile, explore the projects below.'}</p>
          <a href={hasClips ? '#contact' : '#work'}>{hasClips ? 'START A PROJECT' : 'EXPLORE ALL PROJECTS'} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <AnimatePresence>{activeClip && <VideoLightbox clip={activeClip} onClose={() => setActiveClip(null)} />}</AnimatePresence>
    </section>
  )
}
