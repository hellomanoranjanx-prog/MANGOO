import { useEffect, useState } from 'react'
import { playTick } from './lib/sound'

export function useViewportProfile() {
  const [profile, setProfile] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isTablet: false, prefersReducedMotion: false, isFinePointer: true }
    }
    return {
      isMobile: window.innerWidth < 768,
      isTablet: window.innerWidth >= 768 && window.innerWidth < 1100,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isFinePointer: window.matchMedia('(pointer: fine)').matches,
    }
  })

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqFine = window.matchMedia('(pointer: fine)')

    const update = () => {
      setProfile({
        isMobile: window.innerWidth < 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth < 1100,
        prefersReducedMotion: mqReduced.matches,
        isFinePointer: mqFine.matches,
      })
    }

    update()
    window.addEventListener('resize', update, { passive: true })
    mqReduced.addEventListener?.('change', update)
    mqFine.addEventListener?.('change', update)
    return () => {
      window.removeEventListener('resize', update)
      mqReduced.removeEventListener?.('change', update)
      mqFine.removeEventListener?.('change', update)
    }
  }, [])

  return profile
}

// 3D tilt + specular sheen CSS variables on desktop pointers.
export function tiltHandlers(max = 9, disabled = false) {
  if (disabled) return {}
  return {
    onMouseEnter: () => playTick(),
    onMouseMove: (e) => {
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      const x = px - 0.5
      const y = py - 0.5
      el.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    },
    onMouseLeave: (e) => {
      const el = e.currentTarget
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--gx', '50%')
      el.style.setProperty('--gy', '50%')
    },
  }
}

// Magnetic pull for CTAs on fine-pointer desktops.
export function magneticHandlers(strength = 0.28, disabled = false) {
  if (disabled) return {}
  return {
    onMouseEnter: () => playTick(),
    onMouseMove: (e) => {
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * strength
      const dy = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.setProperty('--mx', `${dx.toFixed(1)}px`)
      el.style.setProperty('--my', `${dy.toFixed(1)}px`)
    },
    onMouseLeave: (e) => {
      const el = e.currentTarget
      el.style.setProperty('--mx', '0px')
      el.style.setProperty('--my', '0px')
    },
  }
}
