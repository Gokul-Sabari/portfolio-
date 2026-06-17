import { stack, education, certifications } from '../data.js'

export default function Stack() {
  return (
    <section id="stack">
      <div className="container">
        <p className="eyebrow">Stack</p>
        <h2 className="section-title">What I work with</h2>

        <div className="stack-grid">
          {stack.map((g) => (
            <div className="stack-group" key={g.group}>
              <h3 className="stack-group__title mono">{g.group}</h3>
              <div className="stack-group__chips">
                {g.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="edu-cert">
          <div className="edu-cert__block">
            <h3 className="stack-group__title mono">Education</h3>
            <p className="edu-cert__line">{education.degree}</p>
            <p className="edu-cert__sub">
              {education.school} · {education.detail}
            </p>
          </div>
          <div className="edu-cert__block">
            <h3 className="stack-group__title mono">Certifications</h3>
            <ul className="edu-cert__list">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .stack-grid {
          margin-top: 36px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        .stack-group__title {
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-body-soft);
          margin-bottom: 12px;
        }
        .stack-group__chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .edu-cert {
          margin-top: 48px;
          padding-top: 36px;
          border-top: 1px solid var(--color-line);
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        .edu-cert__line {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--color-ink);
        }
        .edu-cert__sub {
          font-size: 0.88rem;
          color: var(--color-body-soft);
          margin-top: 4px;
        }
        .edu-cert__list {
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .edu-cert__list li {
          font-size: 0.88rem;
          color: var(--color-body);
        }
        @media (min-width: 720px) {
          .stack-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .edu-cert {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </section>
  )
}
