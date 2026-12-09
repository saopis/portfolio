import { Cover } from './components/Cover'
import { Profile } from './components/Profile'
import { Competencies } from './components/Competencies'
import { Skills } from './components/Skills'
import { ProjectSlide } from './components/ProjectSlide'
import { InfraSlide } from './components/InfraSlide'
import { ScrollProgress } from './components/ScrollProgress'
import { SiteNav } from './components/SiteNav'
import { infraPages, projects } from './data/content'
import { useSectionParallax } from './hooks/useSectionParallax'
import { useSmoothAnchors } from './hooks/useSmoothAnchors'
import './App.css'

export default function App() {
  useSmoothAnchors()
  useSectionParallax()

  return (
    <div className="presentation">
      <ScrollProgress />
      <a className="skip-link" href="#profile">
        ข้ามไปเนื้อหา
      </a>
      <Cover />
      <SiteNav />
      <main className="site-main">
        <Profile />
        <Competencies />
        <Skills />
        <div className="systems-band systems-band-infra">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner">
            <p className="systems-band-label">IT Infrastructure</p>
            <p className="systems-band-copy">เซิร์ฟเวอร์ ความปลอดภัย และการใช้ข้อมูลเพื่อสนับสนุนการตัดสินใจ</p>
          </div>
        </div>
        {infraPages.map((page) => (
          <InfraSlide key={page.id} page={page} />
        ))}
        <div className="systems-band systems-band-dev">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner">
            <p className="systems-band-label">Software Development</p>
            <p className="systems-band-copy">ระบบงานที่พัฒนาและดูแลให้ใช้งานจริงในโรงพยาบาล</p>
          </div>
        </div>
        {projects.map((project, index) => (
          <ProjectSlide key={project.id} project={project} featured={index === 0} />
        ))}
      </main>
    </div>
  )
}
