import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useViewportProfile } from './hooks'
import IntroLoader from './components/IntroLoader'
import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Manifesto from './components/Manifesto'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const rootRef = useRef(null)
  const { isMobile, prefersReducedMotion } = useViewportProfile()

  useEffect(() => {
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Reveal section headers and editorial blocks smoothly on scroll
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: isMobile ? 20 : 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })

      // Staggered 3D comic panel cards (services + projects)
      gsap.utils.toArray('.gsap-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: isMobile ? 22 : 42, opacity: 0, rotateX: isMobile ? 0 : 6 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.65,
            delay: (index % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      // Desktop scroll storytelling: hero stage depth separation on scroll
      if (!isMobile) {
        gsap.to('.hero__stage', {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.to('.hero__copy', {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, rootRef)

    return () => ctx.revert()
  }, [isMobile, prefersReducedMotion])

  return (
    <div ref={rootRef} className="app-shell">
      <IntroLoader />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Manifesto />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
