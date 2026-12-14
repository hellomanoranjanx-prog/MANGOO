export default function Manifesto() {
  const ticker = [
    'MANORANJAN',
    'DIGITAL EXPERIENCES',
    'AI AUTOMATION',
    'WEB ARCHITECTURE',
    'BUILD FEARLESSLY',
    'SHIP FAST',
  ]

  return (
    <section className="manifesto" aria-label="Creative Manifesto">
      <div className="manifesto__inner gsap-reveal">
        <span className="manifesto__stamp mono">THE CODE</span>
        <h2 className="manifesto__words display">
          <span className="m-y">DESIGN SHARP.</span>{' '}
          <span className="m-i">BUILD FAST.</span>{' '}
          <span className="m-r">AUTOMATE SMART.</span>{' '}
          <span className="m-b">THINK BIGGER.</span>
        </h2>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...ticker, ...ticker, ...ticker].map((item, idx) => (
            <span key={idx} className="mono">
              {item} <em className="ticker__star">✸</em>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
