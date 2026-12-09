import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

function resolveScrollTarget(destination: HTMLElement): HTMLElement {
  const prev = destination.previousElementSibling
  if (prev instanceof HTMLElement && prev.classList.contains('systems-band-glass')) {
    return prev
  }
  return destination
}

function navOffset(): number {
  const nav = document.querySelector('.site-nav')
  const navHeight = nav instanceof HTMLElement ? nav.getBoundingClientRect().height : 56
  return navHeight + 40
}

/** Polished in-page anchor scrolling; accounts for sticky nav + floating glass headings. */
export function useSmoothAnchors() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a[href^="#"]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target && anchor.target !== '_self') return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const destination = document.querySelector(hash)
      if (!(destination instanceof HTMLElement)) return

      event.preventDefault()
      event.stopPropagation()

      const scrollTarget = resolveScrollTarget(destination)
      const top = Math.max(
        0,
        window.scrollY + scrollTarget.getBoundingClientRect().top - navOffset(),
      )

      window.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })

      if (history.replaceState) {
        history.replaceState(null, '', hash)
      }
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [reducedMotion])
}
