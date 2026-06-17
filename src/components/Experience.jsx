import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <p className="eyebrow">Experience</p>
        <h2 className="section-title">Where I've shipped</h2>

        <div className="exp-list">
          {experience.map((job) => (
            <article className="exp-item" key={job.company + job.period}>
              <div className="exp-item__side">
                <p className="exp-item__period mono">{job.period}</p>
                {job.current && <span className="exp-item__badge mono">current</span>}
              </div>
              <div className="exp-item__main">
                <h3 className="exp-item__role">{job.role}</h3>
                <p className="exp-item__company">
                  {job.company} <span className="exp-item__loc">— {job.location}</span>
                </p>
                <ul className="exp-item__bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .exp-list {
          margin-top: 40px;
          display: flex;
          flex-direction: column;
        }
        .exp-item {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
          padding: 28px 0;
          border-top: 1px solid var(--color-line);
        }
        .exp-item:first-child {
          border-top: 1px solid var(--color-line);
        }
        .exp-item__side {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .exp-item__period {
          font-size: 0.78rem;
          color: var(--color-body-soft);
        }
        .exp-item__badge {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--color-good);
          background: rgba(14, 164, 114, 0.1);
          padding: 2px 8px;
          border-radius: 5px;
        }
        .exp-item__role {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--color-ink);
          margin-top: 6px;
        }
        .exp-item__company {
          font-size: 0.95rem;
          color: var(--color-accent-ink);
          font-weight: 600;
          margin-top: 2px;
        }
        .exp-item__loc {
          color: var(--color-body-soft);
          font-weight: 400;
        }
        .exp-item__bullets {
          margin-top: 14px;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .exp-item__bullets li {
          font-size: 0.94rem;
          line-height: 1.6;
          color: var(--color-body);
        }
        @media (min-width: 800px) {
          .exp-item {
            grid-template-columns: 170px 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </section>
  )
}
