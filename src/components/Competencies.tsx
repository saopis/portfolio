import { competencies } from '../data/content'
import { Icon } from './Icons'
import { SlideShell } from './SlideShell'

export function Competencies() {
  return (
    <SlideShell id="competencies" page="03" category="INTRODUCTION" tone="mist">
      <div className="competency-grid">
        {competencies.map((item, index) => (
          <article
            key={item.id}
            className="competency-tile"
            style={{ ['--delay' as string]: `${index * 90}ms` }}
          >
            <span className="competency-icon">
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p className="competency-th">{item.titleTh}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </SlideShell>
  )
}
