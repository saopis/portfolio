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
          <ol className="timeline">
            {profile.experience.map((item) => (
              <li
                key={item.period}
                className={item.period.includes('ปัจจุบัน') ? 'is-current' : undefined}
              >
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-place">{item.place}</span>
              </li>
            ))}
          </ol>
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
          <div className="contact-block">
            <h4>ติดต่อ</h4>
            <ul className="contact-list">
              {profile.emails.map((email) => (
                <li key={email}>
                  <a className="contact-link" href={`mailto:${email}`}>
                    <Icon name="mail" />
                    {email}
                  </a>
                </li>
              ))}
              <li>
                <a className="contact-link" href={`tel:${profile.phone}`}>
                  <Icon name="phone" />
                  Tel. {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </SlideShell>
  )
}
