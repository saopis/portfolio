import type { ProjectPage } from '../data/content'
import { ProjectGallery } from './ProjectGallery'
import { SlideShell } from './SlideShell'

type ProjectSlideProps = {
  project: ProjectPage
  featured?: boolean
}

export function ProjectSlide({ project, featured = false }: ProjectSlideProps) {
  const shots = project.shots ?? []

  return (
    <SlideShell
      id={project.id}
      page={project.page}
      category={project.category}
      tone={featured ? 'mist' : 'light'}
      className={featured ? 'featured-project' : 'project-section'}
    >
      <header className="section-heading project-heading">
        {featured ? (
          <p className="eyebrow featured-label">Featured System</p>
        ) : (
          <p className="eyebrow">Software Development</p>
        )}
        <h2 id={`${project.id}-title`} className="section-title project-title">
          {project.title}
        </h2>
        <p className="section-lead">{project.titleTh}</p>
      </header>

      {shots.length > 0 ? (
        <ProjectGallery title={project.titleTh} shots={shots} featured={featured} />
      ) : null}

      <ol className="flow-track" aria-label="ขั้นตอนของระบบ">
        {project.flow.map((step, index) => (
          <li key={step}>
            <span className="flow-index">{String(index + 1).padStart(2, '0')}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="project-narrative">
        <div>
          <h3>ปัญหา</h3>
          <p>{project.problem}</p>
        </div>
        <div>
          <h3>แนวทาง</h3>
          <p>{project.approach}</p>
        </div>
        <div>
          <h3>ผลลัพธ์</h3>
          <p>{project.outcome}</p>
        </div>
      </div>
    </SlideShell>
  )
}
