import { useEffect, useState } from 'react'
import { Volume2, VolumeX, Menu, X } from 'lucide-react'
import { GENERAL_MESSAGE, SITE } from '../config'
import { isSoundEnabled, playClick, setSoundEnabled } from '../lib/sound'
import WhatsAppButton from './WhatsAppButton'

const LINKS = [
  { href: '#about', num: '01', label: 'About' },
  { href: '#services', num: '02', label: 'Services' },
  { href: '#projects', num: '03', label: 'Works' },
  { href: '#skills', num: '04', label: 'Toolkit' },
  { href: '#contact', num: '05', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled())
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0)
      setScrolled(scrollTop > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const toggleSound = () => {
    const next = setSoundEnabled(!soundOn)
    setSoundOn(next)
  }

  const close = () => {
    playClick()
    setOpen(false)
  }

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-bar" aria-hidden="true">
        <div className="scroll-bar__fill" style={{ width: `${progress}%` }} />
      </div>

      <nav className="nav" aria-label="Main navigation">
        <a href="#top" className="nav__brand" onClick={close} data-cursor="HOME">
          <span className="nav__brand-name display">{SITE.brand}</span>
          <span className="nav__brand-dot" aria-hidden="true" />
        </a>

        <ul className="nav__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav__link" onClick={() => playClick()}>
                <span className="nav__num mono">{l.num}</span>
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <button
            type="button"
            className={`sound-toggle ${soundOn ? 'is-on' : ''}`}
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute subtle UI sound effects' : 'Enable subtle UI sound effects'}
            title={soundOn ? 'Sound ON' : 'Sound OFF'}
            data-cursor="SFX"
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="mono">{soundOn ? 'SFX ON' : 'SFX'}</span>
          </button>

          <WhatsAppButton
            message={GENERAL_MESSAGE}
            className="btn btn--yellow nav__cta"
            cursorLabel="CHAT"
          >
            Let&apos;s Talk →
          </WhatsAppButton>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Width Drawer */}
      <div className={`mobile-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-drawer__head mono">
          <span>{SITE.edition}</span>
          <span>NAVIGATION</span>
        </div>
        <ul className="mobile-drawer__list">
          <li>
            <a href="#top" onClick={close} className="mobile-drawer__link">
              <span className="mono">00</span>
              <span className="display">Home</span>
            </a>
          </li>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} className="mobile-drawer__link">
                <span className="mono">{l.num}</span>
                <span className="display">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-drawer__footer">
          <button
            type="button"
            className={`btn btn--ivory mobile-drawer__sfx ${soundOn ? 'is-on' : ''}`}
            onClick={toggleSound}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{soundOn ? 'Sound Effects: ON' : 'Sound Effects: OFF'}</span>
          </button>
          <WhatsAppButton
            message={GENERAL_MESSAGE}
            className="btn btn--yellow mobile-drawer__cta"
            magnetic={false}
          >
            Chat on WhatsApp →
          </WhatsAppButton>
        </div>
      </div>
    </header>
  )
}
