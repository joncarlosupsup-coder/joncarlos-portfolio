import { useMemo, useState } from 'react'
import { ArrowUpRight, X } from '@/components/slab'
import { caseStudies, type CaseStudy, type CaseStudyCategory } from '@/data/case-studies'

const FILTERS: Array<'All' | CaseStudyCategory> = ['All', 'Meta Ads', 'Creative Strategy', 'Lead Gen', 'AI Creative']

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [open, setOpen] = useState<CaseStudy | null>(null)

  const visible = useMemo(
    () => filter === 'All' ? caseStudies : caseStudies.filter((c) => c.category === filter),
    [filter],
  )

  return (
    <section className="pgrid" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Case Studies</span>
        <h1 className="pgrid__title" id="projects-title">Proof first. Then the process behind it.</h1>
        <p className="pgrid__lede">
          Start with the outcome, then open any case study for the strategy, execution, and lessons behind the numbers.
        </p>
      </header>

      <div className="pfilter" role="group" aria-label="Filter case studies">
        {FILTERS.map((f) => (
          <button key={f} className="pfilter__btn" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="home__glass pgrid__glass">
        <div className="bento bento--projects">
          {visible.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="bento__card bento__card--btn"
              onClick={() => setOpen(c)}
              aria-haspopup="dialog"
            >
              <span className="bento__head">
                <span className="bento__label">
                  <span className="bento__kicker">{c.eyebrow}</span>
                </span>
                <span className="bento__title">{c.title}</span>
                <span className="bento__desc">{c.summary}</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
              </span>

              <div className="bento__media bento__doc" aria-hidden="true">
                <span className="bento__doc-eyebrow">{c.category}</span>
                <span className="bento__doc-title">{c.headlineResult}</span>
                <span className="bento__doc-flow">
                  {c.metrics.slice(0, 3).map((m, i) => (
                    <i key={m.label} className={i === 0 ? 'is-on' : ''}>{m.value}</i>
                  ))}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="pmodal" role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button type="button" className="pmodal__close" onClick={() => setOpen(null)} aria-label="Close">
            <X size={18} weight="bold" />
          </button>
          <article className="pmodal__stage">
            <section className="home__glass" style={{ padding: 'clamp(20px, 3vw, 42px)', maxWidth: 980, margin: '0 auto' }}>
              <span className="pgrid__eyebrow">{open.eyebrow} · {open.category}</span>
              <h2 className="pgrid__title" style={{ marginTop: 8 }}>{open.title}</h2>
              <p className="pgrid__lede">{open.summary}</p>

              <div className="bento" style={{ marginTop: 24 }}>
                {open.metrics.map((m) => (
                  <div key={m.label} className="bento__card">
                    <span className="bento__title">{m.value}</span>
                    <span className="bento__desc">{m.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 28, display: 'grid', gap: 24 }}>
                <section>
                  <span className="pgrid__eyebrow">My role</span>
                  <p className="pgrid__lede">{open.role}</p>
                </section>
                <section>
                  <span className="pgrid__eyebrow">Challenge</span>
                  <p className="pgrid__lede">{open.challenge}</p>
                </section>
                <section>
                  <span className="pgrid__eyebrow">Approach</span>
                  <ul>
                    {open.approach.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </section>
                <section>
                  <span className="pgrid__eyebrow">Outcome</span>
                  <ul>
                    {open.outcome.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </section>
                <section>
                  <span className="pgrid__eyebrow">What I learned</span>
                  <ul>
                    {open.learnings.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </section>
                {open.proofUrl && (
                  <a className="home__cta" href={open.proofUrl} target="_blank" rel="noopener noreferrer">
                    View supporting proof <ArrowUpRight size={16} weight="bold" />
                  </a>
                )}
              </div>
            </section>
          </article>
        </div>
      )}
    </section>
  )
}
