import { profile } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" style={{ background: 'var(--color-ink)' }}>
      <div className="container contact">
        <p className="eyebrow contact__eyebrow">Let's talk</p>
        <h2 className="contact__title">Open to full-stack & backend roles.</h2>
        <p className="contact__sub">
          Based in {profile.location}. Happy to relocate or work remote.
        </p>

        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="contact__link mono">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact__link mono">
            {profile.phone}
          </a>
        </div>

        <p className="contact__foot">
          Built with React · Hosted free on GitHub Pages
        </p>
      </div>

      <style>{`
        .contact {
          text-align: left;
        }
        .contact__eyebrow {
          color: #93c5fd;
        }
        .contact__eyebrow::before {
          background: #93c5fd;
        }
        .contact__title {
          font-size: clamp(1.7rem, 4vw, 2.4rem);
          font-weight: 800;
          color: #fff;
          margin-top: 14px;
          letter-spacing: -0.02em;
          max-width: 520px;
        }
        .contact__sub {
          color: #94a3b8;
          margin-top: 14px;
          font-size: 1rem;
        }
        .contact__actions {
          margin-top: 32px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .contact__link {
          color: #fff;
          font-size: 1rem;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.08);
          padding: 12px 18px;
          border-radius: 8px;
          width: fit-content;
          transition: background 0.15s ease;
        }
        .contact__link:hover {
          background: rgba(255, 255, 255, 0.16);
        }
        .contact__foot {
          margin-top: 56px;
          font-size: 0.8rem;
          color: #64748b;
        }
        @media (min-width: 600px) {
          .contact__actions {
            flex-direction: row;
          }
        }
      `}</style>
    </section>
  )
}
