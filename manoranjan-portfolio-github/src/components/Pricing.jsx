import { SERVICES, PRICING_NOTE, CUSTOM_PROJECT_MESSAGE } from '../config'
import { serviceMessage } from '../lib/whatsapp'
import WhatsAppButton from './WhatsAppButton'

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <span className="badge section__label reveal">04 — Pricing</span>
      <h2 className="display section__title reveal">Transparent pricing.</h2>
      <p className="pricing__note reveal">{PRICING_NOTE}</p>

      <ul className="price-list reveal">
        {SERVICES.map((s) => (
          <li key={s.id} className="price-row">
            <span className="price-row__name">{s.title}</span>
            <span className="price-row__price">
              <small>From</small>
              {s.price}
            </span>
            <WhatsAppButton
              message={serviceMessage(s)}
              className="btn btn--yellow price-row__btn"
              ariaLabel={`Enquire about ${s.title} on WhatsApp`}
            >
              Enquire
            </WhatsAppButton>
          </li>
        ))}
      </ul>

      <div className="custom-cta panel-box reveal">
        <div>
          <h3>Have a unique project in mind?</h3>
          <p>Let’s discuss it.</p>
        </div>
        <WhatsAppButton message={CUSTOM_PROJECT_MESSAGE} className="btn btn--black">
          Discuss on WhatsApp →
        </WhatsAppButton>
      </div>
    </section>
  )
}
