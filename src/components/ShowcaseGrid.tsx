import { ArrowUpRight } from '@/components/slab'

const creatives = [
  {
    title: 'AI / DTC Video Samples',
    type: 'AI UGC · Product Demo · Direct Response',
    role: 'Strategy · Script · AI Production · Edit',
    note: 'A collection of performance-focused AI and DTC creative work across multiple formats.',
    href: 'https://drive.google.com/drive/folders/15b51BcA8ujnWluT0reg3qd0TXMjtwFdd?usp=sharing',
  },
  {
    title: 'Creative Performance Case Study',
    type: 'Creative Analysis · Testing · Iteration',
    role: 'Creative Strategy · Performance Review',
    note: 'A deeper look at how I connect creative decisions with performance data and next-round testing.',
    href: 'https://drive.google.com/file/d/1x9yBRx36FbP56uYzOoICRxdz_ZJT4yRq/view',
  },
  {
    title: 'AI Creative Walkthrough',
    type: 'Workflow · Tooling · Production',
    role: 'Concept · Generation · Editing',
    note: 'A walkthrough of how I move from concept and source material into AI-assisted creative execution.',
    href: 'https://drive.google.com/file/d/1zVdc22WAR3ypJeTXmAGP1Q7RLwiRaf6R/view?usp=sharing',
  },
  {
    title: 'Australian DTC Paid Ad',
    type: 'Paid Social · Ecommerce',
    role: 'Performance Creative',
    note: 'An example from the Australian DTC work tied to measurable Meta Ads performance.',
    href: 'https://drive.google.com/file/d/1-z_DluMxNF4_P1S9vGnglhJ_diCfZIzi/view',
  },
]

export default function ShowcaseGrid() {
  return (
    <section className="pgrid ktools" aria-labelledby="showcase-title">
      <header className="pgrid__head ktools__head">
        <div className="ktools__head-copy">
          <span className="pgrid__eyebrow">Creative Lab</span>
          <h1 className="pgrid__title" id="showcase-title">The work behind the numbers.</h1>
          <p className="pgrid__lede">
            Paid-social concepts, AI-assisted production, direct-response editing, and the systems I use to create testable variations.
          </p>
        </div>
      </header>

      <div className="home__glass ktools__glass" style={{ padding: 'clamp(18px, 2vw, 28px)' }}>
        <div className="bento bento--projects">
          {creatives.map((c) => (
            <a
              key={c.title}
              className="bento__card"
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <span className="bento__head">
                <span className="bento__kicker">{c.type}</span>
                <span className="bento__title">{c.title}</span>
                <span className="bento__desc">{c.note}</span>
                <ArrowUpRight size={15} weight="bold" className="bento__arrow" />
              </span>
              <div className="bento__media bento__doc" aria-hidden="true">
                <span className="bento__doc-eyebrow">My role</span>
                <span className="bento__doc-title">{c.role}</span>
                <span className="bento__doc-line" />
                <span className="bento__doc-line bento__doc-line--short" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
