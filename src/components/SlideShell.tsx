import type { ReactNode } from 'react'
import type { SectionCategory } from '../data/content'
import { useInView } from '../hooks/useInView'

type SlideShellProps = {
  id: string
  page: string
  category: SectionCategory
  children: ReactNode
  tone?: 'light' | 'navy'
  className?: string
}

export function SlideShell({
  id,
  page,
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
      className={`slide tone-${tone} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <div className="slide-frame">
        <div className="slide-body">{children}</div>
        <footer className="slide-footer">
          <span className="slide-category">{category}</span>
          <span className="slide-page">{page}</span>
        </footer>
      </div>
    </section>
  )
}
