import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const NAV_ITEMS = [
  { id: 'profile', label: 'โปรไฟล์' },
  { id: 'competencies', label: 'สมรรถนะ' },
  { id: 'skills', label: 'ทักษะ' },
  { id: 'ipd', label: 'ระบบงาน' },
  { id: 'server', label: 'โครงสร้างพื้นฐาน' },
] as const

export function SiteNav() {
  const [activeId, setActiveId] = useState<string>('profile')
  const [pinned, setPinned] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const nodes = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => Boolean(node),
    )
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.08, 0.2, 0.4],
      },
    )

    for (const node of nodes) observer.observe(node)

    // Also watch later project/infra sections so nav stays on the right group.
    const extraIds = [
      'appointment',
      'queue',
      'eslip',
      'asset',
      'maintenance',
      'backup',
      'analytics',
    ]
    const extras = extraIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))

    const groupObserver = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!hit) return
        const id = hit.target.id
        if (['appointment', 'queue', 'eslip', 'asset', 'maintenance'].includes(id)) {
          setActiveId('ipd')
        } else if (['backup', 'analytics'].includes(id)) {
          setActiveId('server')
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.12, 0.3],
      },
    )

    for (const node of extras) groupObserver.observe(node)

    return () => {
      observer.disconnect()
      groupObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const cover = document.getElementById('cover')
      const travel = cover ? cover.offsetHeight - window.innerHeight : 0
      const threshold = cover
        ? travel > 48
          ? cover.offsetTop + travel * 0.78
          : cover.offsetHeight * 0.72
        : 420
      setPinned(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`site-nav ${pinned ? 'is-pinned' : ''} ${reducedMotion ? 'is-static' : ''}`.trim()}
      aria-label="เมนูส่วนนำเสนอ"
    >
      <div className="site-nav-inner">
        <a className="site-nav-brand" href="#cover">
          Kapho IT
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
