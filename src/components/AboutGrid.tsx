import { ArrowUpRight, MapPin } from '@/components/slab'
import { profile } from '@/data/profile'

const capabilities = [
  'Creative Strategy',
  'Meta Ads & Performance',
  'AI Creative Production',
  'Content Systems',
]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">{`Hi, I’m ${profile.firstName}.`}</h1>
        <p className="pgrid__lede">I sit between creative and performance.</p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            I work across creative strategy, paid media, direct-response content, and AI-assisted production.
            <span> That lets me look at both sides of an ad: what the customer experiences and what the performance data says afterward.</span>
          </p>

          <p className="agrid__note">
            My work usually starts with research and a clear hypothesis, then moves through concept, production, testing, performance review, and iteration. I’m most useful when a brand needs someone who can connect the creative decision to the business outcome.
          </p>

          <ul className="agrid__caps" role="list">
            {capabilities.map((title, i) => (
              <li key={title} className="agrid__cap">
                <span className="agrid__cap-title">{title}</span>
                <span className="agrid__cap-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>

          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark"><MapPin size={16} weight="fill" /></span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Remote · international client work</span>
              </span>
            </span>

            <a
              className="agrid__cell agrid__cell--wide"
              href="https://drive.google.com/file/d/1NJK6kThEZoXLVpaZ6nsxJsPBFbsCY3Q0/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Resume / CV</span>
                <span className="agrid__cell-meta">Experience, skills, and selected work</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" />
            </a>
          </div>
        </div>

        <div className="agrid__portrait">
          <img src={profile.hero.portraitSrc} alt={profile.hero.portraitAlt} loading="eager" decoding="async" width={400} height={400} />
        </div>
      </div>
    </section>
  )
}
