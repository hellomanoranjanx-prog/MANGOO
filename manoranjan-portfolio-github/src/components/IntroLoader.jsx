import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SITE } from '../config'

export default function IntroLoader({ onComplete }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!show) {
      onComplete?.()
      return
    }
    const timer = setTimeout(() => {
      setShow(false)
      onComplete?.()
    }, 980)
    return () => clearTimeout(timer)
  }, [show, onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-105%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="intro-curtain__halftone" />
          <div className="intro-curtain__inner">
            <motion.span
              className="intro-curtain__issue mono"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {SITE.edition}
            </motion.span>
            <motion.div
              className="intro-curtain__title display"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              MANORANJAN<span className="intro-curtain__dot">.</span>
            </motion.div>
            <motion.div
              className="intro-curtain__bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
