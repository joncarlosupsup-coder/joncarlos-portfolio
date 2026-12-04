import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Robot,
  Medal,
  Stack,
  Quotes,
  FunnelSimple,
  Gear,
  AddressBook,
  Globe,
  AppWindow,
} from '@/components/slab'

const OFFERS = [
  { Icon: FunnelSimple, title: 'Creative Strategy', note: 'Research · hooks · briefs · testing' },
  { Icon: Gear, title: 'Meta Ads', note: 'Testing · optimization · scaling' },
  { Icon: AddressBook, title: 'AI Production', note: 'UGC · product scenes · variations' },
  { Icon: Globe, title: 'Content Systems', note: 'Strategy · repurposing · measurement' },
  { Icon: AppWindow, title: 'Creative Analysis', note: 'CTR · hooks · CPA · ROAS' },
] as const

const AI_TOOLS = ['Veo / Flow', 'Kling', 'Higgsfield', 'HeyGen', 'ElevenLabs', 'CapCut', 'Premiere']

const WORK = [
  { name: 'Australian DTC', role: 'Meta Ads + Creative Strategy', work: '3.10x avg · 8.74x peak ROAS' },
  { name: 'F&B Performance', role: 'Paid Growth + Creative', work: '$877 → $13,930 · 15.9x ROAS' },
  { name: 'Automotive', role: 'Lead Generation', work: '1,371 conversations · 35 sold' },
]

function CardHead({ Icon, title, desc }: { Icon: typeof FolderOpen; title: string; desc: string }) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon"><Icon size={20} weight="fill" aria-hidden="true" /></span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  return (
    <nav className="bento" aria-label="Explore the portfolio">
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Case Studies" desc="Campaigns, creative systems, and measurable growth results." />
        <div className="bento__media bento__doc" aria-hidden="true">
          <span className="bento__doc-eyebrow">Featured performance</span>
          <span className="bento__doc-title">15.9x ROAS</span>
          <span className="bento__doc-flow"><i className="is-on">8.74x</i><i>35 sold</i><i>1,371 convos</i></span>
        </div>
      </Link>

      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="The creative + performance background behind the work." />
        <div className="bento__media bento__doc" aria-hidden="true">
          <span className="bento__doc-eyebrow">Positioning</span>
          <span className="bento__doc-title">Creative × Performance</span>
          <span className="bento__doc-line" />
          <span className="bento__doc-line bento__doc-line--short" />
        </div>
      </Link>

      <Link to="/showcase" className="bento__card bento__card--ai">
        <CardHead Icon={Robot} title="AI Creative Lab" desc="AI-assisted ads, product visuals, UGC, and production workflows." />
        <div className="bento__media bento__chips" aria-hidden="true">
          {[0, 1].map((r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...AI_TOOLS.slice(r ? 3 : 0, r ? undefined : 4), ...AI_TOOLS.slice(r ? 3 : 0, r ? undefined : 4)].map((name, i) => (
                  <span key={`${name}-${i}`} className="bento__chip">{name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      <Link to="/projects" className="bento__card bento__card--creds">
        <CardHead Icon={Medal} title="Results" desc="Selected outcomes across ecommerce, lead gen, and creative testing." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring"><strong style={{ fontSize: 18 }}>15.9x</strong></span>
          <span className="bento__badge-tag">Peak campaign ROAS</span>
        </div>
      </Link>

      <Link to="/services" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Capabilities" desc="Creative strategy, Meta Ads, AI production, and content systems." />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile"><Icon size={15} weight="duotone" /></span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </Link>

      <Link to="/testimonials" className="bento__card bento__card--quotes">
        <CardHead Icon={Quotes} title="Client Work" desc="Selected engagements and the outcomes tied to them." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...WORK, ...WORK].map((c, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top"><Quotes size={14} weight="fill" /><b>{c.name}</b></span>
                <span className="bento__review-role">{c.role}</span>
                <span className="bento__review-work">{c.work}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
