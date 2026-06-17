import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" style={{ background: 'var(--color-panel)' }}>
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h2 className="section-title">Things I built end-to-end</h2>

        <div className="proj-grid">
          {projects.map((p) => (
            <article className="proj-card" key={p.title}>
              <h3 className="proj-card__title">{p.title}</h3>
              <p className="proj-card__desc">{p.description}</p>
              <div className="proj-card__tags">
                {p.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .proj-grid {
          margin-top: 36px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }
        .proj-card {
          background: #fff;
          border: 1px solid var(--color-panel-border);
          border-radius: 14px;
          padding: 26px;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .proj-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.08);
        }
        .proj-card__title {
          font-size: 1.08rem;
          font-weight: 700;
          color: var(--color-ink);
        }
        .proj-card__desc {
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--color-body);
          margin-top: 10px;
        }
        .proj-card__tags {
          margin-top: 18px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        @media (min-width: 720px) {
          .proj-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  )
}
