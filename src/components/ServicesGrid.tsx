import { CheckCircle, MagnetStraight, Timer, Trophy } from '@/components/slab'

const capabilities = [
  {
    title: 'Creative Strategy',
    description: 'Research, customer angles, hooks, scripts, briefs, and performance-led iteration.',
    bullets: ['Competitor + audience research', 'Hooks, scripts, and creative briefs', 'Creative testing and iteration'],
  },
  {
    title: 'Meta Ads',
    description: 'Campaign setup, testing, optimization, scaling, and performance diagnosis.',
    bullets: ['Campaign structure + testing', 'CTR, CPA, ROAS analysis', 'Budget and winner decisions'],
  },
  {
    title: 'AI Creative Production',
    description: 'AI-assisted UGC, product scenes, direct-response video, voice, and testable variations.',
    bullets: ['Veo / Flow, Kling, Higgsfield', 'HeyGen + ElevenLabs', 'CapCut + Premiere finishing'],
  },
  {
    title: 'Content Systems',
    description: 'Research-led social content that can be repurposed across channels and measured.',
    bullets: ['Founder Story · Proof · Work in Action', 'Short-form + repurposing', 'Performance review + next iteration'],
  },
]

const stages = [
  { label: 'Research', body: 'Understand the audience, problem, language, offer, references, and performance context.', Icon: MagnetStraight },
  { label: 'Build & Test', body: 'Turn the strongest hypothesis into clear creative, campaign, and content tests.', Icon: Timer },
  { label: 'Diagnose & Iterate', body: 'Use the numbers and the creative itself to decide what to scale, remake, or kill.', Icon: Trophy },
]

export default function ServicesGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="services-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Capabilities</span>
        <h1 className="pgrid__title" id="services-title">Strategy, execution, and the feedback loop between them.</h1>
        <p className="pgrid__lede">I work best where creative and performance need to talk to each other.</p>
      </header>

      <div className="home__glass sgrid__glass">
        <div className="sgrid__method">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">How I work</span>
            <h2 className="sgrid__method-title">Research. Test. Iterate.</h2>
            <p className="sgrid__method-sub">A simple loop that keeps ideas accountable to real performance.</p>
          </div>
          <ol className="sgrid__stages" role="list">
            {stages.map((s, i) => (
              <li key={s.label} className="sgrid__stage">
                <span className="sgrid__stage-ghost">{String(i + 1).padStart(2, '0')}</span>
                <span className="sgrid__stage-icon"><s.Icon size={22} weight="duotone" /></span>
                <h3 className="sgrid__stage-label">{s.label}</h3>
                <p className="sgrid__stage-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="sgrid__offers">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title">What I can own.</h2>
            <p className="sgrid__offers-sub">The exact mix depends on the role, but these are the four lanes I work across most often.</p>
          </div>
          <ul className="bento sgrid__services" role="list">
            {capabilities.map((c, i) => (
              <li key={c.title} className="bento__card sgrid__service">
                <span className="bento__head">
                  <span className="sgrid__service-index">{String(i + 1).padStart(2, '0')} / 04</span>
                  <span className="bento__title">{c.title}</span>
                  <span className="bento__desc">{c.description}</span>
                </span>
                <ul className="sgrid__bullets" role="list">
                  {c.bullets.map((b) => (
                    <li key={b} className="sgrid__bullet"><CheckCircle size={15} weight="duotone" /><span>{b}</span></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
