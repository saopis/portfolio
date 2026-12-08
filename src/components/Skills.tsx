import { skillGroups } from '../data/content'
import { SlideShell } from './SlideShell'

export function Skills() {
  return (
    <SlideShell id="skills" page="04" category="INTRODUCTION" tone="light">
      <header className="section-heading">
        <p className="eyebrow">Technical Skills</p>
        <h2 id="skills-title" className="section-title">
          ทักษะทางเทคนิค
        </h2>
        <p className="section-lead">
          เครื่องมือและเทคโนโลยีที่ใช้จริงในการพัฒนาระบบและดูแลโครงสร้างพื้นฐาน
        </p>
      </header>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SlideShell>
  )
}
