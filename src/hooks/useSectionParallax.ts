import { useEffect } from 'react'
import {
  createParallaxScroller,
  isParallaxSettled,
  lerpToward,
} from './parallaxMotion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

type LayerState = {
  node: HTMLElement
  current: number
  target: number
}

/** Shifts decorative layers slower than their section, using the section box so transforms do not feed back. */
export function useSectionParallax() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const nodeList = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    if (!nodeList.length || reducedMotion) {
      for (const node of nodeList) node.style.removeProperty('transform')
      return
    }

    const layers: LayerState[] = nodeList.map((node) => ({
      node,
      current: 0,
      target: 0,
    }))

    const measureTargets = () => {
      const viewport = window.innerHeight || 1
      for (const layer of layers) {
        const host = layer.node.parentElement
        if (!host) continue
        const rect = host.getBoundingClientRect()
        const speed = Number(layer.node.dataset.parallax) || 0.12
        const center = rect.top + rect.height / 2
        const travel = (viewport * 0.5 - center) * speed
        layer.target = Math.max(-72, Math.min(72, travel))
      }
    }

    const scroller = createParallaxScroller(() => {
      let easing = false
      for (const layer of layers) {
        layer.current = lerpToward(layer.current, layer.target)
        if (isParallaxSettled(layer.current, layer.target, 0.08)) {
          layer.current = layer.target
        } else {
          easing = true
        }
        layer.node.style.transform = `translate3d(0, ${layer.current.toFixed(2)}px, 0)`
      }
      return easing
    })

    const onScroll = () => {
      measureTargets()
      scroller.kick()
    }

    measureTargets()
    for (const layer of layers) {
      layer.current = layer.target
      layer.node.style.transform = `translate3d(0, ${layer.current.toFixed(2)}px, 0)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      scroller.stop()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      for (const layer of layers) layer.node.style.removeProperty('transform')
    }
  }, [reducedMotion])
}