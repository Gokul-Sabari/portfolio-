import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <p className="eyebrow">Available for full-time roles</p>

        <h1 className="hero__name">{profile.name}</h1>

        <p className="hero__role mono">
          <span className="hero__cursor">&gt;</span> {profile.role}
        </p>

        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__meta">
          <span className="hero__meta-item">📍 {profile.location}</span>
          <span className="hero__meta-dot">·</span>
          <span className="hero__meta-item">React.js · Node.js · Python · AWS · Kubernetes</span>
        </div>

        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            Get in touch
          </a>
          <a href="#experience" className="btn btn--secondary">
            See the work ↓
          </a>
        </div>
      </div>

      <style>{`
        .hero {
          padding-top: clamp(72px, 12vw, 120px);
          padding-bottom: clamp(40px, 6vw, 56px);
        }
        .hero__inner {
          max-width: 760px;
        }
        .hero__name {
          font-size: clamp(2.4rem, 6vw, 3.6rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          color: var(--color-ink);
          line-height: 1.05;
          margin-top: 18px;
        }
        .hero__role {
          font-size: clamp(1rem, 2vw, 1.15rem);
          font-weight: 500;
          color: var(--color-accent-ink);
          margin-top: 14px;
        }
        .hero__cursor {
          color: var(--color-body-soft);
        }
        .hero__tagline {
          font-size: clamp(1.05rem, 2vw, 1.25rem);
          color: var(--color-body);
          margin-top: 20px;
          max-width: 600px;
          line-height: 1.6;
        }
        .hero__meta {
          margin-top: 24px;
          font-size: 0.92rem;
          color: var(--color-body-soft);
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }
        .hero__meta-dot {
          opacity: 0.5;
        }
        .hero__actions {
          margin-top: 36px;
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btn {
          font-size: 0.92rem;
          font-weight: 600;
          padding: 12px 22px;
          border-radius: 8px;
          transition: all 0.15s ease;
          display: inline-flex;
          align-items: center;
        }
        .btn--primary {
          background: var(--color-accent);
          color: #fff;
        }
        .btn--primary:hover {
          background: var(--color-accent-ink);
        }
        .btn--secondary {
          background: transparent;
          color: var(--color-ink);
          border: 1px solid var(--color-line);
        }
        .btn--secondary:hover {
          border-color: var(--color-body-soft);
        }
      `}</style>
    </section>
  )
}
