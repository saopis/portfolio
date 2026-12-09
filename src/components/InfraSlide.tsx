import type { InfraPage } from '../data/content'
import { Icon } from './Icons'
import { SlideShell } from './SlideShell'

type InfraSlideProps = {
  page: InfraPage
}

export function InfraSlide({ page }: InfraSlideProps) {
  return (
    <SlideShell id={page.id} page={page.page} category={page.category} tone="navy">
      <header className="section-heading infra-heading">
        <p className="eyebrow">IT Infrastructure</p>
        <h2 id={`${page.id}-title`} className="section-title project-title">
          {page.title}
        </h2>
        <p className="section-lead">{page.titleTh}</p>
      </header>

      <div className="infra-layout">
        <aside className="infra-hero-card">
          <div className="infra-hero-icon" aria-hidden="true">
            <Icon name={page.icon} />
          </div>
          <p className="infra-summary">{page.summary}</p>
          <ul className="infra-stack" aria-label="เทคโนโลยีหลัก">
            {page.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>

        <div className="infra-points">
          {page.points.map((point, index) => (
            <article key={point.label} className="infra-point-card">
              <span className="infra-point-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{point.label}</h3>
              <p>{point.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </SlideShell>
  )
}