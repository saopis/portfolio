import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Drives --cover-p (0–1) while the hero stage is scrolling, so CSS layers can move at different speeds. */
export function useCoverParallax(stageRef: RefObject<HTMLElement | null>) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || reducedMotion) {
      stage?.style.removeProperty('--cover-p')
      return
    }

    let frame = 0

    const update = () => {
      const distance = Math.max(stage.offsetHeight - window.innerHeight, 1)
      const ratio = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / distance))
      stage.style.setProperty('--cover-p', ratio.toFixed(4))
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
      stage.style.removeProperty('--cover-p')
    }
  }, [stageRef, reducedMotion])
}
