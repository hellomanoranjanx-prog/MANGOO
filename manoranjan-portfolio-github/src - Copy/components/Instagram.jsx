import { INSTAGRAM_URL } from '../config'
import { InstagramIcon } from './illustrations'

export default function Instagram() {
  return (
    <section id="instagram" className="section">
      <div className="ig__card reveal">
        <div className="ig__icon">
          <InstagramIcon />
        </div>
        <div>
          <h2 className="display">Follow the build.</h2>
          <p>Follow along for new projects, experiments and behind-the-scenes work.</p>
        </div>
        {INSTAGRAM_URL ? (
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn--yellow">
            Follow me on Instagram →
          </a>
        ) : (
          <span className="soon mono">Instagram link coming soon</span>
        )}
      </div>
    </section>
  )
}
