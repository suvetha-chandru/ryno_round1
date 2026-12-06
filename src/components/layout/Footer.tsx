import { Logo } from '../ui/Logo'
import { ArrowUp } from 'lucide-react'
import './layout.css'

export function Footer() {
  return (
    <>
      <section className="footer-cta shell" aria-labelledby="footer-cta-title">
        <div className="footer-cta-inner">
          <span className="footer-cta-eyebrow">A delivery concept, made tangible</span>
          <h2 id="footer-cta-title">A clearer route starts with a conversation.</h2>
          <p>Explore the sample business flow or see how this concept comes together.</p>
          <a className="footer-cta-button" href="#business">
            Explore business delivery
          </a>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-inner shell">
          <div className="footer-brand">
            <Logo />
            <p>Goods moving with a little more clarity.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <div className="footer-link-group">
              <h2>Product</h2>
              <a href="#fleet">Fleet</a>
              <a href="#how-it-works">How it works</a>
              <a href="#ops-pulse">Ops Pulse</a>
            </div>
            <div className="footer-link-group">
              <h2>Partners</h2>
              <a href="#business">Business</a>
              <a href="#drivers">Drivers</a>
            </div>
            <div className="footer-link-group">
              <h2>Help</h2>
              <a href="#faq">FAQ</a>
            </div>
          </nav>
          <div className="footer-bottom">
            <p className="concept-note">
              A concept project by Suve. Not affiliated with Ryno Mobility. All data shown is sample
              data.
            </p>
            <button
              type="button"
              className="back-to-top"
              onClick={() => document.getElementById('top')?.scrollIntoView()}
            >
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
