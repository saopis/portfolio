import { useRef } from 'react'
import { profile } from '../data/content'
import { useCoverParallax } from '../hooks/useCoverParallax'
import { CoverArt } from './CoverArt'
import { Icon } from './Icons'
import { PortraitShowcase } from './PortraitShowcase'

export function Cover() {
  const coverRef = useRef<HTMLElement | null>(null)
  const atmosphereRef = useRef<HTMLDivElement | null>(null)
  const artRef = useRef<HTMLDivElement | null>(null)

  useCoverParallax(coverRef, atmosphereRef, artRef)

  return (
    <section id="cover" ref={coverRef} className="cover" aria-labelledby="cover-brand">
      <div ref={atmosphereRef} className="cover-atmosphere cover-parallax" aria-hidden="true" />
      <div className="cover-grid" aria-hidden="true" />
      <div ref={artRef} className="cover-parallax-art">
        <CoverArt />
      </div>

      <div className="cover-inner">
        <header className="cover-top">
          <div className="cover-org">
            <span className="cover-mark" aria-hidden="true">
              <Icon name="cross" />
            </span>
            <span>{profile.organization}</span>
          </div>
          <p className="cover-role-top">{profile.role}</p>
        </header>

        <div className="cover-main">
          <div className="cover-copy">
            <p className="cover-kicker reveal-1">{profile.taglineEn}</p>
            <h1 id="cover-brand" className="cover-name reveal-2">
              <span className="cover-name-th">{profile.nameTh}</span>
              <span className="cover-name-en">{profile.nameEn}</span>
            </h1>
            <p className="cover-tagline reveal-3">{profile.taglineTh}</p>
            <div className="cover-cta reveal-4">
              <a className="btn-primary" href="#profile">
                เริ่มนำเสนอ
              </a>
              <a className="btn-ghost" href="#ipd">
                เลื่อนดูผลงาน
              </a>
            </div>
          </div>

          <figure className="cover-portrait reveal-3">
            <PortraitShowcase />
          </figure>
        </div>

        <a className="cover-scroll" href="#profile" aria-label="เลื่อนไปโปรไฟล์">
          <span>เลื่อนดู</span>
          <Icon name="chevron" />
        </a>
      </div>
    </section>
  )
}
