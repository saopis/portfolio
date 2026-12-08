import type { InfraPage } from '../data/content'
import { SlideShell } from './SlideShell'

type InfraSlideProps = {
  page: InfraPage
}

export function InfraSlide({ page }: InfraSlideProps) {
  return (
    <SlideShell id={page.id} page={page.page} category={page.category} tone="navy">
      <header className="section-heading">
        <p className="eyebrow">IT Infrastructure</p>
        <h2 id={`${page.id}-title`} className="section-title project-title">
          {page.title}
        </h2>
        <p className="section-lead">{page.titleTh}</p>
      </header>
      <p className="infra-summary">{page.summary}</p>

      <div className="infra-points">
        {page.points.map((point) => (
          <article key={point.label}>
            <h3>{point.label}</h3>
            <p>{point.detail}</p>
          </article>
        ))}
      </div>
    </SlideShell>
  )
}
