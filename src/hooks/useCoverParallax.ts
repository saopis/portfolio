import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Subtle cover depth: atmosphere and art drift slower than the page. */
export function useCoverParallax(
  coverRef: RefObject<HTMLElement | null>,
  atmosphereRef: RefObject<HTMLElement | null>,
  artRef: RefObject<HTMLElement | null>,
) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const cover = coverRef.current
    const atmosphere = atmosphereRef.current
    const art = artRef.current
    if (!cover || reducedMotion) {
      atmosphere?.style.removeProperty('transform')
      art?.style.removeProperty('transform')
      return
    }

    let frame = 0

    const update = () => {
      const rect = cover.getBoundingClientRect()
      const height = Math.max(cover.offsetHeight, 1)
      const scrolled = Math.min(Math.max(-rect.top, 0), height)
      const ratio = scrolled / height

      if (atmosphere) {
        atmosphere.style.transform = `translate3d(0, ${(ratio * 36).toFixed(2)}px, 0)`
      }
      if (art) {
        art.style.transform = `translate3d(0, ${(ratio * 22).toFixed(2)}px, 0)`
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
      atmosphere?.style.removeProperty('transform')
      art?.style.removeProperty('transform')
    }
  }, [coverRef, atmosphereRef, artRef, reducedMotion])
}
