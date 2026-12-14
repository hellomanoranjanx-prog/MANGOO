import { GENERAL_MESSAGE, SITE, WHATSAPP_DISPLAY } from '../config'
import WhatsAppButton from './WhatsAppButton'

const LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Works' },
  { href: '#skills', label: 'Toolkit' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand-stage">
          <p className="footer__mega display" aria-label={SITE.brand}>
            {SITE.brand}
            <span>.</span>
          </p>
        </div>

        <div className="footer__middle">
          <div>
            <span className="footer__label mono">CHAPTER INDEX</span>
            <ul className="footer__nav">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__cta-box">
            <span className="footer__label mono">DIRECT LINE // {WHATSAPP_DISPLAY}</span>
            <WhatsAppButton
              message={GENERAL_MESSAGE}
              className="btn btn--yellow"
              cursorLabel="CHAT"
            >
              Chat with Manoranjan →
            </WhatsAppButton>
          </div>
        </div>

        <div className="footer__bottom mono">
          <span>
            © {new Date().getFullYear()} {SITE.owner.toUpperCase()}. ALL RIGHTS RESERVED.
          </span>
          <span>DIGITAL CREATOR • WEB DEVELOPER • AI AUTOMATION BUILDER</span>
          <a href="#top" className="footer__top-link">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
