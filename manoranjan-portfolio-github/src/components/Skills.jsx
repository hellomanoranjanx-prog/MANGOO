import { useState } from 'react'
import { SKILLS } from '../config'
import { tiltHandlers, useViewportProfile } from '../hooks'
import { playClick } from '../lib/sound'

export default function Skills() {
  const [selected, setSelected] = useState(SKILLS[0])
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const disableTilt = isMobile || prefersReducedMotion || !isFinePointer

  return (
    <section id="skills" className="section section--ivory skills-sec">
      <div className="section__inner">
        <div className="section__head section__head--split gsap-reveal">
          <div>
            <span className="chapter-tag mono">CHAPTER 04 // THE TOOLKIT</span>
            <h2 className="section__title display">
              SKILLS &amp; <span className="title-mark title-mark--yellow">SYSTEMS.</span>
            </h2>
          </div>
          <p className="section__aside">
            Click or hover any sticker to inspect how it powers Manoranjan&apos;s web builds and AI automations.
          </p>
        </div>

        <div className="toolkit__layout">
          {/* Interactive Sticker Wall */}
          <div className="toolkit__stickers gsap-reveal" role="list" aria-label="Technical and creative skills">
            {SKILLS.map((skill) => {
              const isActive = selected.id === skill.id
              return (
                <button
                  key={skill.id}
                  type="button"
                  role="listitem"
                  className={`skill-sticker ${isActive ? 'is-active' : ''}`}
                  style={{
                    '--sticker-bg': skill.color,
                    '--sticker-fg': skill.textColor,
                    '--sticker-tilt': `${skill.tilt}deg`,
                  }}
                  onClick={() => {
                    playClick()
                    setSelected(skill)
                  }}
                  onMouseEnter={() => setSelected(skill)}
                  {...tiltHandlers(10, disableTilt)}
                  data-cursor="INSPECT"
                >
                  <span className="skill-sticker__cat mono">{skill.category}</span>
                  <span className="skill-sticker__name display">{skill.name}</span>
                </button>
              )
            })}
          </div>

          {/* Live Inspector Panel */}
          <aside className="toolkit__inspector gsap-reveal" aria-live="polite">
            <div className="inspector-card" {...tiltHandlers(5, disableTilt)}>
              <div className="inspector-card__head mono">
                <span>TOOLKIT INSPECTOR</span>
                <span>{selected.category}</span>
              </div>
              <div
                className="inspector-card__badge"
                style={{ background: selected.color, color: selected.textColor }}
              >
                <span className="display">{selected.name}</span>
              </div>
              <p className="inspector-card__summary">{selected.summary}</p>
              <div className="inspector-card__footer mono">
                <span>STATUS: ACTIVE IN PRODUCTION</span>
                <span>MANORANJAN // STACK</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
