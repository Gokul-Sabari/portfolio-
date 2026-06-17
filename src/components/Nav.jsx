import { profile } from '../data.js'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__brand mono">
          GS<span className="nav__brand-dim">.dev</span>
        </a>
        <nav className="nav__links">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={`/portfolio/${profile.resumeFile}`}
          className="nav__cta"
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
      </div>

      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--color-line);
        }
        .nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .nav__brand {
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--color-ink);
        }
        .nav__brand-dim {
          color: var(--color-body-soft);
        }
        .nav__links {
          display: none;
          gap: 28px;
        }
        .nav__link {
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--color-body);
          transition: color 0.15s ease;
        }
        .nav__link:hover {
          color: var(--color-ink);
        }
        .nav__cta {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          font-weight: 600;
          color: #fff;
          background: var(--color-ink);
          padding: 8px 16px;
          border-radius: 7px;
          transition: background 0.15s ease;
        }
        .nav__cta:hover {
          background: var(--color-accent-ink);
        }
        @media (min-width: 720px) {
          .nav__links {
            display: flex;
          }
        }
      `}</style>
    </header>
  )
}
