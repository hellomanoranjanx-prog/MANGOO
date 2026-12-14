import { SERVICES } from '../config'
import { serviceMessage } from '../lib/whatsapp'
import { tiltHandlers, useViewportProfile } from '../hooks'
import { ART } from './illustrations'
import WhatsAppButton from './WhatsAppButton'

export default function Services() {
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const disableTilt = isMobile || prefersReducedMotion || !isFinePointer

  return (
    <section id="services" className="section section--ivory services">
      <div className="section__inner">
        <div className="section__head section__head--split gsap-reveal">
          <div>
            <span className="chapter-tag mono">CHAPTER 02 // ARSENAL &amp; PRICING</span>
            <h2 className="section__title display">
              3D INTERACTIVE <span className="title-mark title-mark--yellow">SERVICES.</span>
            </h2>
          </div>
          <p className="section__aside">
            Every engagement starts with a clear scope and direct communication. Pick a system below to open a pre-filled WhatsApp enquiry.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className={`service-panel service-panel--${service.tone} gsap-card`}
              style={{ '--card-tilt': `${idx % 2 === 0 ? -0.8 : 0.8}deg` }}
              {...tiltHandlers(8, disableTilt)}
              data-cursor="SELECT"
            >
              <div className="service-panel__glare" aria-hidden="true" />
              <div className="service-panel__top">
                <div className="service-panel__meta">
                  <span className="service-panel__issue mono">{service.issue}</span>
                  <span className="service-panel__badge mono">{service.badge}</span>
                </div>
                <div className="service-panel__art">{ART[service.art]}</div>
              </div>

              <h3 className="service-panel__title display">{service.title}</h3>
              <p className="service-panel__desc">{service.description}</p>

              <ul className="service-panel__features">
                {service.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <div className="service-panel__bottom">
                <div className="service-panel__price">
                  <span className="mono">STARTING AT</span>
                  <strong className="display">{service.price}</strong>
                </div>

                <WhatsAppButton
                  message={serviceMessage(service)}
                  className="btn service-panel__cta"
                  ariaLabel={`Enquire about ${service.title} starting at ${service.price} on WhatsApp`}
                  cursorLabel="WHATSAPP"
                >
                  Enquire on WhatsApp →
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
