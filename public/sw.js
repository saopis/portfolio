const CACHE_NAME = 'panare-portfolio-v1'
const SHELL = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/portrait.png',
  '/portrait.jpg',
]

function sameOriginFetch(input) {
  return fetch(input, { credentials: 'include', redirect: 'follow' })
}

function isUsable(response) {
  if (!response || !response.ok) return false
  if (response.redirected) {
    try {
      const finalUrl = new URL(response.url)
      if (finalUrl.origin !== self.location.origin) return false
    } catch {
      return false
    }
  }
  const type = response.headers.get('content-type') || ''
  if (type.includes('text/html') && !String(response.url).includes('/index.html') && new URL(response.url).pathname !== '/') {
    return false
  }
  return true
}

async function precacheShell() {
  const cache = await caches.open(CACHE_NAME)
  await Promise.all(
    SHELL.map(async (url) => {
      try {
        const response = await sameOriginFetch(url)
        if (isUsable(response)) await cache.put(url, response.clone())
      } catch {
        // Auth redirects or offline install should not block activation.
      }
    }),
  )
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheShell().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

function canCache(response) {
  return isUsable(response) && (response.status === 200 || response.type === 'opaque')
}

async function putCache(request, response) {
  if (!canCache(response)) return
  const cache = await caches.open(CACHE_NAME)
  await cache.put(request, response.clone())
}

async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await sameOriginFetch(request)
  await putCache(request, response)
  return response
}

async function networkFirstNavigation(request) {
  try {
    const response = await sameOriginFetch(request)
    await putCache(request, response)
    if (isUsable(response)) {
      const cache = await caches.open(CACHE_NAME)
      await cache.put('/index.html', response.clone())
    }
    return response
  } catch {
    return (
      (await caches.match(request)) ||
      (await caches.match('/index.html')) ||
      (await caches.match('/')) ||
      Response.error()
    )
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin
  const isFont =
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'

  if (!sameOrigin && !isFont) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request))
    return
  }

  event.respondWith(
    cacheFirst(request).catch(async () => {
      const cached = await caches.match(request)
      if (cached) return cached
      try {
        return await sameOriginFetch(request)
      } catch {
        return new Response('', { status: 504, statusText: 'Offline' })
      }
    }),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})
