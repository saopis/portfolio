import { Cover } from './components/Cover'
import { Profile } from './components/Profile'
import { Competencies } from './components/Competencies'
import { Skills } from './components/Skills'
import { ProjectSlide } from './components/ProjectSlide'
import { InfraSlide } from './components/InfraSlide'
import { ScrollProgress } from './components/ScrollProgress'
import { infraPages, projects } from './data/content'
import { useSmoothAnchors } from './hooks/useSmoothAnchors'
import './App.css'

export default function App() {
  useSmoothAnchors()

  return (
    <div className="presentation">
      <ScrollProgress />
      <a className="skip-link" href="#profile">
        ข้ามไปเนื้อหา
      </a>
      <Cover />
      <Profile />
      <Competencies />
      <Skills />
      {projects.map((project, index) => (
        <ProjectSlide key={project.id} project={project} featured={index === 0} />
      ))}
      {infraPages.map((page) => (
        <InfraSlide key={page.id} page={page} />
      ))}
    </div>
  )
}
