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
        <div className="systems-band systems-band-glass systems-band-competencies">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner systems-band-rich">
            <p className="systems-band-label">Core Competencies</p>
            <h2 id="competencies-title" className="systems-band-title">
              สมรรถนะหลัก
            </h2>
            <p className="systems-band-copy">
              สี่แกนงานที่รองรับการเปลี่ยนผ่านระบบโรงพยาบาลสู่ดิจิทัลอย่างน่าเชื่อถือ
            </p>
          </div>
        </div>
        <Competencies />
        <div className="systems-band systems-band-glass systems-band-skills">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner systems-band-rich">
            <p className="systems-band-label">Technical Skills</p>
            <h2 id="skills-title" className="systems-band-title">
              ทักษะทางเทคนิค
            </h2>
            <p className="systems-band-copy">
              เครื่องมือและเทคโนโลยีที่ใช้จริงในการพัฒนาระบบและดูแลโครงสร้างพื้นฐาน
            </p>
          </div>
        </div>
        <Skills />
        <div className="systems-band systems-band-glass systems-band-infra">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner systems-band-rich">
            <p className="systems-band-label">IT Infrastructure</p>
            <p className="systems-band-title">โครงสร้างพื้นฐานไอที</p>
            <p className="systems-band-copy">
              เซิร์ฟเวอร์ ความปลอดภัย และการใช้ข้อมูลเพื่อสนับสนุนการตัดสินใจ
            </p>
          </div>
        </div>
        {infraPages.map((page) => (
          <InfraSlide key={page.id} page={page} />
        ))}
        <div className="systems-band systems-band-glass systems-band-dev">
          <div className="systems-band-glow" data-parallax="0.22" aria-hidden="true" />
          <div className="section-inner systems-band-inner systems-band-rich">
            <p className="systems-band-label">Software Development</p>
            <p className="systems-band-title">การพัฒนาซอฟต์แวร์</p>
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
