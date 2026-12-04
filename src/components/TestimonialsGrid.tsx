import { ArrowUpRight, Gauge, Robot, Code } from '@/components/slab'

const WORK = [
  {
    index: '01',
    name: 'Australian DTC Mattress',
    role: 'Meta Ads + Creative Strategy',
    summary: 'Managed a performance-led paid social workflow focused on profitable purchases and creative iteration.',
    proof: '$15.7K+ spend · 3.10x avg ROAS · 8.74x peak',
    href: 'https://drive.google.com/file/d/1TSnzd5UPbQb1UPe4-fhMnJLax6hBlVoo/view',
    Icon: Gauge,
  },
  {
    index: '02',
    name: 'F&B Performance',
    role: 'Paid Growth + Creative',
    summary: 'Aligned offer, creative, and campaign execution around revenue rather than vanity engagement.',
    proof: '$877 spend → $13,930 revenue · 15.9x ROAS',
    href: '/projects',
    Icon: Robot,
  },
  {
    index: '03',
    name: 'Automotive Lead Generation',
    role: 'Meta Lead Gen + Performance Strategy',
    summary: 'Focused on buyer conversations and downstream sales outcomes instead of cheap lead volume alone.',
    proof: '1,371 buyer conversations · 35 vehicles sold in 60 days',
    href: '/projects',
    Icon: Code,
  },
]

export default function TestimonialsGrid() {
  return (
    <section className="pgrid tgrid" aria-labelledby="testimonials-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Client Work</span>
        <h1 className="pgrid__title" id="testimonials-title">Selected engagements, with proof attached.</h1>
        <p className="pgrid__lede">No filler testimonials here yet — just the work and measurable outcomes I can currently verify.</p>
      </header>

      <div className="home__glass tgrid__glass">
        <div className="tgrid__ledger" style={{ gridColumn: '1 / -1' }}>
          <div className="tgrid__ledger-head">
            <h2 className="tgrid__ledger-title">What I’ve worked on.</h2>
            <p className="tgrid__ledger-sub">More client quotes and project visuals can be added as we collect them.</p>
          </div>

          <ul className="tgrid__clients" role="list">
            {WORK.map((c) => {
              const Icon = c.Icon
              const external = c.href.startsWith('http')
              return (
                <li key={c.index} className="tgrid__client">
                  <span className="tgrid__client-ghost" aria-hidden="true">{c.index}</span>
                  <span className="tgrid__client-mark" aria-hidden="true"><Icon size={22} weight="duotone" /></span>
                  <span className="tgrid__client-body">
                    <span className="tgrid__client-head">
                      <span className="tgrid__client-name">{c.name}</span>
                      <span className="tgrid__client-role">{c.role}</span>
                    </span>
                    <span className="tgrid__client-daily">{c.summary}</span>
                    <span className="tgrid__client-role" style={{ marginTop: 8 }}>{c.proof}</span>
                    <a
                      href={c.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="agrid__link"
                      style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                    >
                      View proof <ArrowUpRight size={14} weight="bold" />
                    </a>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
