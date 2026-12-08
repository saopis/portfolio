/** Scroll-linked parallax eases toward measured targets instead of snapping each frame. */
export const PARALLAX_LERP = 0.1

export function lerpToward(current: number, target: number, factor = PARALLAX_LERP) {
  return current + (target - current) * factor
}

export function isParallaxSettled(current: number, target: number, epsilon = 0.0004) {
  return Math.abs(current - target) < epsilon
}

type ParallaxScroller = {
  kick: () => void
  stop: () => void
}

/** Starts a short RAF loop on scroll; `tick` returns whether easing still needs frames. */
export function createParallaxScroller(tick: () => boolean): ParallaxScroller {
  const settleMs = 140
  let frame = 0
  let scrolling = false
  let settleTimer = 0
  let loopActive = false

  const loop = () => {
    const keepEasing = tick()
    if (scrolling || keepEasing) {
      frame = requestAnimationFrame(loop)
    } else {
      loopActive = false
    }
  }

  const kick = () => {
    scrolling = true
    window.clearTimeout(settleTimer)
    settleTimer = window.setTimeout(() => {
      scrolling = false
      if (!loopActive) {
        loopActive = true
        frame = requestAnimationFrame(loop)
      }
    }, settleMs)

    if (!loopActive) {
      loopActive = true
      frame = requestAnimationFrame(loop)
    }
  }

  const stop = () => {
    scrolling = false
    window.clearTimeout(settleTimer)
    cancelAnimationFrame(frame)
    loopActive = false
  }

  return { kick, stop }
}