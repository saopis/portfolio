import { coverPortraitHighlights, profile } from '../data/content'
import { Icon } from './Icons'

export function PortraitShowcase() {
  const { experience, systems } = coverPortraitHighlights

  return (
    <div className="portrait-showcase">
      <div className="portrait-chip portrait-chip-exp float-chip-a">
        <span className="portrait-chip-icon">
          <Icon name="shield" />
        </span>
        <span className="portrait-chip-text">
          <strong>{experience.value}</strong>
          <span>{experience.label}</span>
        </span>
      </div>

      <div className="portrait-glass">
        <div className="portrait-glass-blob portrait-glass-blob-a" aria-hidden="true" />
        <div className="portrait-glass-blob portrait-glass-blob-b" aria-hidden="true" />
        <div className="portrait-sparkle float-chip-b" aria-hidden="true">
          <Icon name="sparkle" />
        </div>
        <div className="portrait-glass-media">
          <img
            className="portrait-photo"
            src="/portrait.png"
            alt={`รูปถ่ายทางการ ${profile.nameTh}`}
            width={682}
            height={1024}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div className="portrait-chip portrait-chip-stats float-chip-c">
        <p className="portrait-chip-kicker">{systems.title}</p>
        <p className="portrait-chip-metric">{systems.value}</p>
        <svg className="portrait-mini-chart" viewBox="0 0 120 36" aria-hidden="true">
          <path
            d="M4 28 L22 24 38 26 52 18 68 20 84 12 100 14 116 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="portrait-chip-note">{systems.note}</p>
      </div>
    </div>
  )
}