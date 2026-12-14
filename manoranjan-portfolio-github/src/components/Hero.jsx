import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AVAILABILITY, GENERAL_MESSAGE, SITE } from '../config'
import { magneticHandlers, tiltHandlers, useViewportProfile } from '../hooks'
import WhatsAppButton from './WhatsAppButton'
import { ComicBurst, HandDrawnArrow } from './illustrations'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

export default function Hero() {
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const heroRef = useRef(null)
  const stageRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const enable3DCanvas = !isMobile && !prefersReducedMotion

  // Smooth pointer parallax driving both the 3D Three.js scene and layered portrait planes
  useEffect(() => {
    if (isMobile || prefersReducedMotion || !isFinePointer) return
    const hero = heroRef.current
    if (!hero) return

    const onMove = (e) => {
      const r = hero.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
      mouseRef.current.x = nx
      mouseRef.current.y = ny

      if (stageRef.current) {
        stageRef.current.style.setProperty('--px', `${(nx * 14).toFixed(1)}px`)
        stageRef.current.style.setProperty('--py', `${(ny * 10).toFixed(1)}px`)
      }
    }

    const onLeave = () => {
      mouseRef.current.x = 0
      mouseRef.current.y = 0
      if (stageRef.current) {
        stageRef.current.style.setProperty('--px', '0px')
        stageRef.current.style.setProperty('--py', '0px')
      }
    }

    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
    }
  }, [isMobile, prefersReducedMotion, isFinePointer])

  const anim = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <header id="top" ref={heroRef} className="hero">
      {/* Volumetric ambient CSS glow & comic halftone layers */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__beam hero__beam--blue" />
        <div className="hero__beam hero__beam--yellow" />
        <div className="hero__beam hero__beam--red" />
        <div className="hero__grid-overlay" />
      </div>

      {/* Real WebGL Three.js 3D depth scene on desktop/tablet */}
      {enable3DCanvas && (
        <Suspense fallback={null}>
          <HeroScene3D mouseRef={mouseRef} />
        </Suspense>
      )}

      <div className="hero__shell">
        {/* LEFT COLUMN — BRANDING, HEADLINE, SUPPORTING COPY & CTAS */}
        <div className="hero__copy">
          <motion.div className="hero__eyebrow-row" {...anim(0.1)}>
            <span className="hero__hey mono">HEY, I&apos;M</span>
            <span className="hero__avail mono">
              <span className="hero__avail-dot" aria-hidden="true" />
              {AVAILABILITY}
            </span>
          </motion.div>

          <motion.h1 className="hero__name display" {...anim(0.18)}>
            MANORANJAN<span className="hero__name-dot">.</span>
          </motion.h1>

          <motion.p className="hero__role-line mono" {...anim(0.26)}>
            DIGITAL CREATOR • WEB DEVELOPER • AI AUTOMATION BUILDER
          </motion.p>

          <motion.h2 className="hero__headline display" {...anim(0.32)}>
            NOT JUST ANOTHER{' '}
            <span className="comic-chip comic-chip--yellow">DIGITAL</span>{' '}
            <span className="comic-chip comic-chip--red">CREATOR.</span>
          </motion.h2>

          <motion.p className="hero__sub" {...anim(0.4)}>
            I BUILD DIGITAL EXPERIENCES AND AUTOMATE THE FUTURE.
          </motion.p>

          <motion.div className="hero__ctas" {...anim(0.48)}>
            <a
              href="#services"
              className="btn btn--yellow btn--lg"
              data-cursor="EXPLORE"
              {...magneticHandlers(0.22, isMobile || prefersReducedMotion || !isFinePointer)}
            >
              EXPLORE MY WORLD →
            </a>
            <WhatsAppButton
              message={GENERAL_MESSAGE}
              className="btn btn--red btn--lg"
              cursorLabel="HIRE"
            >
              LET&apos;S WORK TOGETHER
            </WhatsAppButton>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — LAYERED 3D PORTRAIT STAGE */}
        <motion.div
          ref={stageRef}
          className="hero__stage"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Depth Plane -2: Cobalt offset comic slab */}
          <div className="hero-portrait__back hero-portrait__back--blue" aria-hidden="true" />

          {/* Depth Plane -1: Electric yellow halftone offset slab */}
          <div className="hero-portrait__back hero-portrait__back--yellow" aria-hidden="true" />

          {/* Depth Plane 0: Real Portrait with crisp studio framing */}
          <div
            className="hero-portrait__frame"
            {...tiltHandlers(7, isMobile || prefersReducedMotion || !isFinePointer)}
          >
            <div className="hero-portrait__header mono">
              <span>{SITE.edition}</span>
              <span className="hero-portrait__rec">● LIVE STUDIO</span>
            </div>

            <div className="hero-portrait__media">
              <img
                src={SITE.portrait}
                alt="Portrait of Manoranjan — Digital creator, web developer, and AI automation builder"
                className="hero-portrait__img"
              />
              <div className="hero-portrait__vignette" aria-hidden="true" />
            </div>

            <div className="hero-portrait__footer">
              <span className="display hero-portrait__caption">MANORANJAN</span>
              <span className="mono hero-portrait__tag">WEB • AI • SYSTEMS</span>
            </div>
          </div>

          {/* Depth Plane +1: Floating 3D comic speech bubble */}
          <div className="hero-float hero-float--speech" data-depth="1">
            <span className="mono">MAIN CHARACTER ENERGY</span>
            <strong>WEB + AI AUTOMATION</strong>
          </div>

          {/* Depth Plane +2: Comic starburst sticker + hand-drawn arrow */}
          <div className="hero-float hero-float--burst" aria-hidden="true" data-depth="2">
            <ComicBurst className="hero-float__burst-svg" />
            <span className="display hero-float__burst-text">
              VOL.
              <br />
              01
            </span>
          </div>

          <div className="hero-float hero-float--note" aria-hidden="true">
            <HandDrawnArrow className="hero-float__arrow" />
            <span className="hand">The human behind the builds</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a href="#about" className="hero__scroll-cue mono" aria-label="Scroll to About section">
        <span>SCROLL TO ENTER STORY</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </header>
  )
}
