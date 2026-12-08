import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Shifts decorative layers slower than their section, using the section box so transforms do not feed back. */
export function useSectionParallax() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    if (!nodes.length || reducedMotion) {
      for (const node of nodes) node.style.removeProperty('transform')
      return
    }

    let frame = 0

    const update = () => {
      const viewport = window.innerHeight || 1
      for (const node of nodes) {
        const host = node.parentElement
        if (!host) continue
        const rect = host.getBoundingClientRect()
        const speed = Number(node.dataset.parallax) || 0.12
        const center = rect.top + rect.height / 2
        const travel = (viewport * 0.5 - center) * speed
        const y = Math.max(-72, Math.min(72, travel))
        node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      for (const node of nodes) node.style.removeProperty('transform')
    }
  }, [reducedMotion])
}
