import { useEffect, type RefObject } from 'react'
import {
  createParallaxScroller,
  isParallaxSettled,
  lerpToward,
} from './parallaxMotion'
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

    let current = 0
    let target = 0

    const measureTarget = () => {
      const distance = Math.max(stage.offsetHeight - window.innerHeight, 1)
      target = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / distance))
    }

    const apply = () => {
      stage.style.setProperty('--cover-p', current.toFixed(4))
    }

    const scroller = createParallaxScroller(() => {
      current = lerpToward(current, target)
      if (isParallaxSettled(current, target)) {
        current = target
      }
      apply()
      return !isParallaxSettled(current, target)
    })

    const onScroll = () => {
      measureTarget()
      scroller.kick()
    }

    measureTarget()
    current = target
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      scroller.stop()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      stage.style.removeProperty('--cover-p')
    }
  }, [stageRef, reducedMotion])
}