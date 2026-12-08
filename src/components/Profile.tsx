import { profile } from '../data/content'
import { Icon } from './Icons'
import { SlideShell } from './SlideShell'

export function Profile() {
  return (
    <SlideShell id="profile" page="02" category="INTRODUCTION" tone="light">
      <header className="section-heading">
        <p className="eyebrow">Professional Profile</p>
        <h2 id="profile-title" className="section-title">
          ประวัติและบทบาทงาน
        </h2>
        <p className="section-lead">
          ประสบการณ์พัฒนาระบบและดูแลโครงสร้างพื้นฐานสารสนเทศในโรงพยาบาลจริง
        </p>
      </header>

      <div className="profile-layout">
        <article className="profile-block">
          <h3>การศึกษา</h3>
          <p>{profile.education}</p>
        </article>

        <article className="profile-block">
          <h3>ประสบการณ์การทำงาน</h3>
          <ul className="timeline">
            {profile.experience.map((item) => (
              <li key={item.period}>
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-place">{item.place}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="profile-block">
          <h3>ตำแหน่งและหน้าที่</h3>
          <p>
            <strong>{profile.role}</strong> — {profile.duties}
          </p>
        </article>

        <article className="profile-block accent">
          <h3>ความสนใจ</h3>
          <p>{profile.interest}</p>
          <a className="phone-link" href={`tel:${profile.phone}`}>
            <Icon name="phone" />
            {profile.phone}
          </a>
        </article>
      </div>
    </SlideShell>
  )
}
