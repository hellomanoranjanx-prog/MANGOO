import { ABOUT_ROLES, SITE } from '../config'
import { tiltHandlers, useViewportProfile } from '../hooks'
import { HandDrawnArrow } from './illustrations'

export default function About() {
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const disableTilt = isMobile || prefersReducedMotion || !isFinePointer

  return (
    <section id="about" className="section section--ivory about">
      <div className="section__inner">
        <div className="section__head gsap-reveal">
          <span className="chapter-tag mono">CHAPTER 01 // CHARACTER FILE</span>
          <h2 className="section__title display">
            THE HUMAN BEHIND <span className="title-mark title-mark--blue">THE PIXELS.</span>
          </h2>
        </div>

        <div className="about__grid">
          {/* Left: 3D Layered Character Portrait Spread */}
          <div className="about__visual gsap-reveal">
            <div className="about__plate-back" aria-hidden="true" />
            <figure
              className="about__card"
              {...tiltHandlers(8, disableTilt)}
              data-cursor="CREATOR"
            >
              <div className="about__card-top mono">
                <span>CHARACTER // 01</span>
                <span>MANORANJAN</span>
              </div>
              <div className="about__photo-wrap">
                <img
                  src={SITE.portrait}
                  alt="Manoranjan — Digital creator, website developer, and AI automation builder"
                  className="about__photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="about__caption">
                <span className="display">MANORANJAN</span>
                <span className="mono">CREATOR • BUILDER • FOUNDER</span>
              </figcaption>
            </figure>

            <div className="about__annotation" aria-hidden="true">
              <HandDrawnArrow className="about__arrow" />
              <span className="hand">Design + Practical AI</span>
            </div>
          </div>

          {/* Right: Editorial Bio + 5 Roles */}
          <div className="about__content gsap-reveal">
            <div className="about__speech">
              <span className="about__speech-label mono">ORIGIN STORY</span>
              <p className="about__lead">
                I&apos;m <strong>Manoranjan</strong> — building clean digital products and practical AI automation systems for modern businesses.
              </p>
              <p className="about__body">
                My work lives where strong visual identity meets dependable engineering. Whether crafting an expressive website or wiring an automated WhatsApp and voice pipeline, every build is focused on clarity, speed, and real-world usefulness.
              </p>
            </div>

            <div className="about__roles-wrap">
              <div className="about__roles-head mono">IDENTITY &amp; FOCUS</div>
              <ul className="role-list">
                {ABOUT_ROLES.map((role) => (
                  <li key={role.id} className="role-item" data-cursor={role.tag}>
                    <span className="role-item__num mono">{role.tag}</span>
                    <div className="role-item__text">
                      <strong>{role.label}</strong>
                      <span>{role.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
