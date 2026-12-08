import type { ReactNode } from 'react'
import type { SectionCategory } from '../data/content'
import { useInView } from '../hooks/useInView'

type SlideShellProps = {
  id: string
  page?: string
  category: SectionCategory
  children: ReactNode
  tone?: 'light' | 'mist' | 'navy'
  className?: string
}

export function SlideShell({
  id,
  category,
  children,
  tone = 'light',
  className = '',
}: SlideShellProps) {
  const { ref, visible } = useInView<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      className={`site-section tone-${tone} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      aria-labelledby={`${id}-title`}
      data-category={category}
    >
      <div className="section-parallax" data-parallax="0.16" aria-hidden="true" />
      <div className="section-inner">
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}
