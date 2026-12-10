import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const NAV_ITEMS = [
  { id: 'profile', label: 'โปรไฟล์' },
  { id: 'competencies', label: 'สมรรถนะ' },
  { id: 'skills', label: 'ทักษะ' },
  { id: 'server', label: 'โครงสร้างพื้นฐาน' },
  { id: 'ipd', label: 'ระบบงาน' },
] as const

/** Document order; each maps to the nav item that should highlight. */
const SCROLL_SECTIONS: { id: string; navId: (typeof NAV_ITEMS)[number]['id'] }[] = [
  { id: 'profile', navId: 'profile' },
  { id: 'competencies', navId: 'competencies' },
  { id: 'skills', navId: 'skills' },
  { id: 'server', navId: 'server' },
  { id: 'backup', navId: 'server' },
  { id: 'analytics', navId: 'server' },
  { id: 'ipd', navId: 'ipd' },
  { id: 'appointment', navId: 'ipd' },
  { id: 'queue', navId: 'ipd' },
  { id: 'eslip', navId: 'ipd' },
  { id: 'asset', navId: 'ipd' },
  { id: 'inventory', navId: 'ipd' },
  { id: 'maintenance', navId: 'ipd' },
  { id: 'website', navId: 'ipd' },
]

const ACTIVE_LINE_RATIO = 0.28

export function SiteNav() {
  const [activeId, setActiveId] = useState<string>('profile')
  const [pinned, setPinned] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const update = () => {
      const cover = document.getElementById('cover')
      const travel = cover ? cover.offsetHeight - window.innerHeight : 0
      const threshold = cover
        ? travel > 48
          ? cover.offsetTop + travel * 0.78
          : cover.offsetHeight * 0.72
        : 420
      setPinned(window.scrollY > threshold)

      const activationLine = window.innerHeight * ACTIVE_LINE_RATIO
      let nextNav: (typeof NAV_ITEMS)[number]['id'] = 'profile'

      for (const { id, navId } of SCROLL_SECTIONS) {
        const node = document.getElementById(id)
        if (!node) continue
        if (node.getBoundingClientRect().top <= activationLine) {
          nextNav = navId
        }
      }

      setActiveId((prev) => (prev === nextNav ? prev : nextNav))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav
      className={`site-nav ${pinned ? 'is-pinned' : ''} ${reducedMotion ? 'is-static' : ''}`.trim()}
      aria-label="เมนูส่วนนำเสนอ"
    >
      <div className="site-nav-inner">
        <a className="site-nav-brand" href="#cover">
          Panare IT
        </a>
        <ul className="site-nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeId === item.id ? 'is-active' : undefined}
                aria-current={activeId === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}