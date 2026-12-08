import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Polished in-page anchor scrolling on top of CSS scroll-behavior. */
export function useSmoothAnchors() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a[href^="#"]')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const destination = document.querySelector(hash)
      if (!(destination instanceof HTMLElement)) return

      event.preventDefault()
      destination.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })

      if (history.replaceState) {
        history.replaceState(null, '', hash)
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [reducedMotion])
}
