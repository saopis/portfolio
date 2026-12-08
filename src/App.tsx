import { Cover } from './components/Cover'
import { Profile } from './components/Profile'
import { Competencies } from './components/Competencies'
import { Skills } from './components/Skills'
import { ProjectSlide } from './components/ProjectSlide'
import { InfraSlide } from './components/InfraSlide'
import { infraPages, projects } from './data/content'
import './App.css'

export default function App() {
  return (
    <div className="presentation">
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
