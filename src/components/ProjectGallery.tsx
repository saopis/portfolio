import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectShot } from '../data/content'
import { Icon } from './Icons'

type ProjectGalleryProps = {
  title: string
  shots: ProjectShot[]
  featured?: boolean
}

export function ProjectGallery({ title, shots, featured = false }: ProjectGalleryProps) {
  const labelId = useId()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const total = shots.length
  const current = shots[active] ?? shots[0]

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % total)
      if (event.key === 'ArrowLeft') setActive((index) => (index - 1 + total) % total)
    }

    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, total])

  if (!current || total === 0) return null

  const go = (delta: number) => {
    setActive((index) => (index + delta + total) % total)
  }

  return (
    <>
      <div className="photo-gallery" aria-labelledby={labelId}>
        <div className="photo-gallery-top">
          <p id={labelId} className="photo-gallery-label">
            Photo Gallery
          </p>
          <p className="photo-gallery-count">
            {active + 1} / {total}
          </p>
        </div>

        <figure className="photo-gallery-stage">
          <div className="photo-gallery-frame">
            <button
              type="button"
              className="photo-gallery-open"
              onClick={() => setOpen(true)}
              aria-label={`ขยายภาพ ${current.caption}`}
            >
              <img
                src={current.src}
                alt={current.alt}
                loading={featured ? 'eager' : 'lazy'}
                decoding="async"
              />
            </button>

            {total > 1 ? (
              <>
                <button
                  type="button"
                  className="photo-gallery-nav is-prev"
                  onClick={() => go(-1)}
                  aria-label="ภาพก่อนหน้า"
                >
                  <Icon name="chevron" />
                </button>
                <button
                  type="button"
                  className="photo-gallery-nav is-next"
                  onClick={() => go(1)}
                  aria-label="ภาพถัดไป"
                >
                  <Icon name="chevron" />
                </button>
              </>
            ) : null}
          </div>
          <figcaption>{current.caption}</figcaption>
        </figure>

        {total > 1 ? (
          <div className="photo-gallery-thumbs" role="tablist" aria-label={`ภาพประกอบ ${title}`}>
            {shots.map((shot, index) => {
              const selected = index === active
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`photo-gallery-thumb${selected ? ' is-active' : ''}`}
                  onClick={() => setActive(index)}
                >
                  <img src={shot.src} alt="" loading="lazy" decoding="async" />
                  <span className="photo-gallery-thumb-caption">{shot.caption}</span>
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      {open
        ? createPortal(
            <div
              className="photo-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
              onClick={() => setOpen(false)}
            >
              <div
                className="photo-lightbox-panel"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="photo-lightbox-close"
                  onClick={() => setOpen(false)}
                  aria-label="ปิดแกลเลอรี"
                >
                  <Icon name="close" />
                </button>
                {total > 1 ? (
                  <>
                    <button
                      type="button"
                      className="photo-lightbox-nav is-prev"
                      onClick={() => go(-1)}
                      aria-label="ภาพก่อนหน้า"
                    >
                      <Icon name="chevron" />
                    </button>
                    <button
                      type="button"
                      className="photo-lightbox-nav is-next"
                      onClick={() => go(1)}
                      aria-label="ภาพถัดไป"
                    >
                      <Icon name="chevron" />
                    </button>
                  </>
                ) : null}
                <div className="photo-lightbox-media">
                  <img src={current.src} alt={current.alt} />
                </div>
                <p className="photo-lightbox-caption">
                  <span>
                    {active + 1}/{total}
                  </span>
                  {current.caption}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
