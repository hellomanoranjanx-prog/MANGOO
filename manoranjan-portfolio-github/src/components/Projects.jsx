import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../config'
import { tiltHandlers, useViewportProfile } from '../hooks'
import { ART } from './illustrations'
import WhatsAppButton from './WhatsAppButton'

export default function Projects() {
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const disableTilt = isMobile || prefersReducedMotion || !isFinePointer

  return (
    <section id="projects" className="section section--black projects-sec">
      <div className="section__inner">
        <div className="section__head section__head--split gsap-reveal">
          <div>
            <span className="chapter-tag chapter-tag--yellow mono">CHAPTER 03 // CREATIVE UNIVERSE</span>
            <h2 className="section__title display">
              SELECTED <span className="title-mark title-mark--red">WORKS.</span>
            </h2>
          </div>
          <p className="section__aside section__aside--light">
            Systems, interfaces, and AI prototypes engineered for real-world utility. Ask via WhatsApp for a live walkthrough of any build.
          </p>
        </div>

        <div className="works-grid">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`work-card ${idx === 0 ? 'work-card--featured' : ''} gsap-card`}
              {...tiltHandlers(6, disableTilt)}
              data-cursor={project.url ? 'OPEN' : 'DEMO'}
            >
              <div className="work-card__depth" style={{ background: project.accent }} aria-hidden="true" />

              <div className="work-card__preview" style={{ '--preview-bg': project.accent }}>
                <div className="work-card__halftone" aria-hidden="true" />
                <span className="work-card__num mono">ISSUE #{project.index}</span>
                <span className="work-card__year mono">{project.year}</span>

                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="work-card__img"
                    loading="lazy"
                  />
                ) : (
                  <div className="work-card__art">{ART[project.art]}</div>
                )}
              </div>

              <div className="work-card__body">
                <span className="work-card__cat mono">{project.category}</span>
                <h3 className="work-card__title display">{project.title}</h3>
                <p className="work-card__desc">{project.description}</p>

                <ul className="work-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="mono">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="work-card__footer">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--yellow"
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <WhatsAppButton
                      message={`Hi Manoranjan! I saw "${project.title}" in your Selected Works and would love to see a walkthrough or discuss something similar.`}
                      className="btn btn--ivory"
                      cursorLabel="WALKTHROUGH"
                    >
                      Request Live Demo →
                    </WhatsAppButton>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
