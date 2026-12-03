import { Link } from 'react-router-dom'
import { SealCheck, CaretRight, Stack, Robot, ChartLineUp, User } from '@/components/slab'
import { profile } from '@/data/profile'
import QuickMenu from './QuickMenu'

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
          <SealCheck size={16} weight="fill" className="hprofile__verified" aria-label={profile.verifiedLabel} />
        </span>
        <span className="hprofile__handle">{profile.role}</span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILES = [
  { n: '01', label: 'Case Studies', to: '/projects', title: 'Performance proof', desc: 'ROAS, revenue, lead-gen, and campaign breakdowns.', Icon: ChartLineUp },
  { n: '02', label: 'Capabilities', to: '/services', title: 'What I can own', desc: 'Creative strategy, Meta Ads, AI production, and content systems.', Icon: Stack },
  { n: '03', label: 'Creative Lab', to: '/showcase', title: 'The work behind the numbers', desc: 'AI UGC, direct response, product demos, and creative workflows.', Icon: Robot, accent: true },
  { n: '04', label: 'About', to: '/about', title: 'Creative × Performance', desc: 'How I think, work, and connect creative decisions to business outcomes.', Icon: User },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec"><h2 className="hsec__title">Explore</h2></div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className={`htile${'accent' in t && t.accent ? ' htile--accent' : ''}`}>
              <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/projects" className="hsec__link">
            Selected proof
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>

      <Link to="/projects" className="hproof" aria-label="Selected performance results">
        <span className="hproof__stage htile__glyph">
          <ChartLineUp size={48} weight="duotone" aria-hidden="true" />
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">15.9x ROAS · 8.74x DTC peak · 35 vehicles sold</span>
          <span className="hproof__meta">Open the case studies for context, strategy, and execution.</span>
        </span>
      </Link>
    </>
  )
}
