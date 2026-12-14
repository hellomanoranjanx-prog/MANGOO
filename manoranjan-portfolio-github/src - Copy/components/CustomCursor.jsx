import { useEffect, useRef, useState } from 'react'
import { useViewportProfile } from '../hooks'

export default function CustomCursor() {
  const { isMobile, isFinePointer, prefersReducedMotion } = useViewportProfile()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isMobile || !isFinePointer || prefersReducedMotion) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      }
      const target = e.target?.closest?.('a, button, [data-cursor]')
      if (target) {
        setActive(true)
        setLabel(target.getAttribute('data-cursor') || '')
      } else {
        setActive(false)
        setLabel('')
      }
    }

    const onLeave = () => setVisible(false)

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [isMobile, isFinePointer, prefersReducedMotion])

  if (isMobile || !isFinePointer || prefersReducedMotion) return null

  return (
    <div className={`cursor-layer ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <div ref={ringRef} className={`cursor-ring ${active ? 'is-active' : ''} ${label ? 'has-label' : ''}`}>
        {label ? <span className="cursor-ring__label">{label}</span> : null}
      </div>
      <div ref={dotRef} className={`cursor-dot ${active ? 'is-active' : ''}`} />
    </div>
  )
}
