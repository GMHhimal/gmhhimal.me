import { lazy, Suspense, useEffect } from 'react'
import { ScrollProgress } from '@/components/animations/ScrollProgress'
import { Nav } from '@/components/navigation/Nav'
import { Hero } from '@/components/hero/Hero'
import { Showreel } from '@/components/showreel/Showreel'
import './showreel.css'
import { About } from '@/components/about/About'
import { Services } from '@/components/services/Services'
import { Projects } from '@/components/projects/Projects'
import { CaseStudy } from '@/components/projects/CaseStudy'
import { CaseStudyProvider } from '@/components/projects/caseStudyContext'
import { Experience } from '@/components/experience/Experience'
import { Education } from '@/components/education/Education'
import { Certifications } from '@/components/certifications/Certifications'
import { Footer } from '@/components/contact/Footer'
import { ScrollTrigger } from '@/lib/motion'

// WebGL sections are split into their own chunks and loaded on demand
const SkillsBowl = lazy(() => import('@/components/skills-bowl/SkillsBowl'))
const Contact = lazy(() => import('@/components/contact/Contact'))

/**
 * Page order is built for visitors who want answers fast:
 * who I am → selected work → what I offer → about → skills (3D) → experience
 * → education → contact.
 * Native scrolling, no preloader: content is readable the moment the page opens.
 */
export default function App() {
  useEffect(() => {
    // lazy sections change the page height; re-measure the 3D scroll scenes once they settle
    let t = 0
    let lastH = 0
    const ro = new ResizeObserver(([e]) => {
      const h = Math.round(e.contentRect.height)
      if (Math.abs(h - lastH) < 2) return
      lastH = h
      clearTimeout(t)
      t = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    })
    ro.observe(document.querySelector('main')!)
    return () => {
      clearTimeout(t)
      ro.disconnect()
    }
  }, [])

  return (
    <CaseStudyProvider>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to work
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero ready />
        <Showreel />
        <Projects />
        <Services />
        <About />
        <Suspense fallback={<div className="h-[100svh]" />}>
          <SkillsBowl />
        </Suspense>
        <Experience />
        <Education />
        <Certifications />
        <Suspense fallback={<div className="h-[100svh]" />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <CaseStudy />
    </CaseStudyProvider>
  )
}
