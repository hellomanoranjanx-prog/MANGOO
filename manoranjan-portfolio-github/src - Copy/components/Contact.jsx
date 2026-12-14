import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import {
  CUSTOM_PROJECT_MESSAGE,
  EMAIL_ADDRESS,
  EMAIL_PLACEHOLDER,
  GENERAL_MESSAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../config'
import { whatsappUrl } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './illustrations'
import WhatsAppButton from './WhatsAppButton'

export default function Contact() {
  return (
    <section id="contact" className="section section--black contact-sec">
      <div className="contact-sec__backdrop" aria-hidden="true">
        <div className="contact-sec__grid" />
        <div className="contact-sec__glow contact-sec__glow--yellow" />
        <div className="contact-sec__glow contact-sec__glow--blue" />
      </div>

      <div className="section__inner contact-sec__inner">
        <div className="contact-sec__hero gsap-reveal">
          <span className="chapter-tag chapter-tag--red mono">FINAL CHAPTER // YOUR MOVE</span>
          <h2 className="contact-sec__title display">
            LET&apos;S MAKE SOMETHING{' '}
            <span className="title-mark title-mark--yellow">IMPOSSIBLE</span>{' '}
            <span className="title-mark title-mark--blue">TO IGNORE.</span>
          </h2>
          <p className="contact-sec__sub">
            Ready for a high-character website, an AI WhatsApp assistant, or a custom automation system? Start a direct conversation on WhatsApp.
          </p>

          <div className="contact-sec__ctas">
            <WhatsAppButton
              message={GENERAL_MESSAGE}
              className="btn btn--yellow btn--mega"
              cursorLabel="START"
            >
              <WhatsAppIcon />
              <span>START A PROJECT ON WHATSAPP</span>
              <ArrowUpRight size={22} />
            </WhatsAppButton>

            <WhatsAppButton
              message={CUSTOM_PROJECT_MESSAGE}
              className="btn btn--ivory btn--lg"
              cursorLabel="CUSTOM"
            >
              Discuss a Custom Build →
            </WhatsAppButton>
          </div>
        </div>

        <div className="contact-cards gsap-reveal">
          {/* Direct WhatsApp */}
          <a
            href={whatsappUrl(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-card--yellow"
            data-cursor="CHAT"
          >
            <div className="contact-card__icon">
              <MessageCircle size={22} />
            </div>
            <div className="contact-card__meta">
              <span className="mono">WHATSAPP DIRECT</span>
              <strong>{WHATSAPP_DISPLAY}</strong>
            </div>
            <ArrowUpRight size={18} className="contact-card__arrow" />
          </a>

          {/* Instagram Placeholder or Live Link */}
          {INSTAGRAM_URL ? (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              data-cursor="FOLLOW"
            >
              <div className="contact-card__icon">
                <InstagramIcon />
              </div>
              <div className="contact-card__meta">
                <span className="mono">INSTAGRAM</span>
                <strong>{INSTAGRAM_HANDLE}</strong>
              </div>
              <ArrowUpRight size={18} className="contact-card__arrow" />
            </a>
          ) : (
            <div className="contact-card contact-card--muted">
              <div className="contact-card__icon">
                <InstagramIcon />
              </div>
              <div className="contact-card__meta">
                <span className="mono">INSTAGRAM</span>
                <strong>{INSTAGRAM_HANDLE}</strong>
              </div>
            </div>
          )}

          {/* Email Placeholder or Live Link */}
          {EMAIL_ADDRESS ? (
            <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-card" data-cursor="EMAIL">
              <div className="contact-card__icon">
                <Mail size={22} />
              </div>
              <div className="contact-card__meta">
                <span className="mono">EMAIL</span>
                <strong>{EMAIL_ADDRESS}</strong>
              </div>
              <ArrowUpRight size={18} className="contact-card__arrow" />
            </a>
          ) : (
            <div className="contact-card contact-card--muted">
              <div className="contact-card__icon">
                <Mail size={22} />
              </div>
              <div className="contact-card__meta">
                <span className="mono">EMAIL</span>
                <strong>{EMAIL_PLACEHOLDER}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
