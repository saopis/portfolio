const SW_URL = '/sw.js'

function registerNow() {
  navigator.serviceWorker
    .register(SW_URL, { scope: '/' })
    .then((registration) => registration.update())
    .catch(() => {
      // Registration can fail on unsupported hosts; the site still works online.
    })
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return

  const start = () => registerNow()

  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })

  window.addEventListener('pageshow', start)
}

/** Clear caches, unregister the worker, register again, then reload fresh content. */
export async function resetServiceWorkerCache() {
  if ('caches' in window) {
    const keys = await caches.keys()
    await Promise.all(keys.map((key) => caches.delete(key)))
  }

  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations()
    await Promise.all(registrations.map((registration) => registration.unregister()))
    try {
      await navigator.serviceWorker.register(SW_URL)
    } catch {
      // Continue to reload even if re-register fails.
    }
  }

  const url = new URL(window.location.href)
  url.searchParams.set('fresh', String(Date.now()))
  window.location.replace(url.toString())
}
