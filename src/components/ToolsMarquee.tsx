import { useMemo } from 'react'

const tools = [
  'Meta Ads Manager',
  'Google Flow / Veo',
  'Kling',
  'Higgsfield',
  'HeyGen',
  'ElevenLabs',
  'ChatGPT',
  'Claude',
  'CapCut',
  'Premiere Pro',
  'Canva',
]

export default function ToolsMarquee() {
  const doubled = useMemo(() => [...tools, ...tools], [])
  return (
    <section className="tools-marquee" aria-label="Tools I work with" data-reveal>
      <div className="tools-marquee__track" aria-hidden="true">
        {doubled.map((name, i) => (
          <div key={`${name}-${i}`} className="tools-marquee__item">
            <span className="tools-marquee__tile" />
            <span className="tools-marquee__label">{name}</span>
          </div>
        ))}
      </div>
      <ul className="sr-only">{tools.map((name) => <li key={name}>{name}</li>)}</ul>
    </section>
  )
}
