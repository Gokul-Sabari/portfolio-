import { impactMetrics } from '../data.js'

export default function ImpactStrip() {
  return (
    <section className="impact" aria-label="Key metrics">
      <div className="container">
        <div className="impact__bar mono">
          <span className="impact__dot" aria-hidden="true" />
          status: all systems shipped
        </div>
        <div className="impact__grid">
          {impactMetrics.map((m, i) => (
            <div className="impact__cell" key={m.label}>
              <div className="impact__value mono">
                {m.value}
                <span className="impact__unit">{m.unit}</span>
              </div>
              <div className="impact__label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .impact {
          padding: 0;
          border-top: 1px solid var(--color-line);
          border-bottom: 1px solid var(--color-line);
          background: var(--color-panel);
        }
        .impact__bar {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          color: var(--color-good);
          padding-top: 18px;
          font-weight: 500;
        }
        .impact__dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--color-good);
          box-shadow: 0 0 0 3px rgba(14, 164, 114, 0.18);
        }
        .impact__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          padding: 22px 0 30px;
        }
        .impact__cell {
          padding: 14px 18px;
          border-left: 1px solid var(--color-panel-border);
        }
        /* 2-column grid: col 1 (odd) starts a row, no left border / left padding */
        .impact__cell:nth-child(odd) {
          padding-left: 0;
          border-left: none;
        }
        .impact__value {
          font-size: clamp(1.6rem, 3.4vw, 2.1rem);
          font-weight: 700;
          color: var(--color-ink);
          line-height: 1;
        }
        .impact__unit {
          font-size: 0.95rem;
          color: var(--color-accent-ink);
          margin-left: 2px;
        }
        .impact__label {
          font-size: 0.82rem;
          color: var(--color-body-soft);
          margin-top: 6px;
        }
        @media (min-width: 640px) {
          .impact__grid {
            grid-template-columns: repeat(4, 1fr);
          }
          .impact__cell:nth-child(odd) {
            padding-left: 18px;
            border-left: 1px solid var(--color-panel-border);
          }
          .impact__cell:nth-child(1) {
            padding-left: 0;
            border-left: none;
          }
        }
      `}</style>
    </section>
  )
}
