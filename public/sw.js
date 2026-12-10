const CACHE_NAME = 'panare-portfolio-v3'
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
  '/resume.pdf',
  '/fonts/ibm-plex-sans-thai-400-thai.woff2',
  '/fonts/ibm-plex-sans-thai-400-latin.woff2',
  '/fonts/ibm-plex-sans-thai-400-latin-ext.woff2',
  '/fonts/ibm-plex-sans-thai-500-thai.woff2',
  '/fonts/ibm-plex-sans-thai-500-latin.woff2',
  '/fonts/ibm-plex-sans-thai-500-latin-ext.woff2',
  '/fonts/ibm-plex-sans-thai-600-thai.woff2',
  '/fonts/ibm-plex-sans-thai-600-latin.woff2',
  '/fonts/ibm-plex-sans-thai-600-latin-ext.woff2',
  '/fonts/ibm-plex-sans-thai-700-thai.woff2',
  '/fonts/ibm-plex-sans-thai-700-latin.woff2',
  '/fonts/ibm-plex-sans-thai-700-latin-ext.woff2',
  '/fonts/sarabun-400-thai.woff2',
  '/fonts/sarabun-400-latin.woff2',
  '/fonts/sarabun-400-latin-ext.woff2',
  '/fonts/sarabun-500-thai.woff2',
  '/fonts/sarabun-500-latin.woff2',
  '/fonts/sarabun-500-latin-ext.woff2',
  '/fonts/sarabun-600-thai.woff2',
  '/fonts/sarabun-600-latin.woff2',
  '/fonts/sarabun-600-latin-ext.woff2',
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

function isDocumentNavigation(request) {
  const path = new URL(request.url).pathname
  return path === '/' || path.endsWith('.html') || !/\.[a-z0-9]+$/i.test(path)
}

async function rangedResponse(request, response) {
  const range = request.headers.get('range')
  if (!range || !response || response.status === 206) return response
  const match = /bytes=(\d+)-(\d*)/.exec(range)
  if (!match) return response
  const buffer = await response.clone().arrayBuffer()
  const start = Number(match[1])
  const end = match[2] ? Math.min(Number(match[2]), buffer.byteLength - 1) : buffer.byteLength - 1
  if (!Number.isFinite(start) || start >= buffer.byteLength || end < start) {
    return new Response('', {
      status: 416,
      headers: { 'Content-Range': `bytes */${buffer.byteLength}` },
    })
  }
  const slice = buffer.slice(start, end + 1)
  const headers = new Headers(response.headers)
  headers.set('Content-Range', `bytes ${start}-${end}/${buffer.byteLength}`)
  headers.set('Content-Length', String(slice.byteLength))
  headers.set('Accept-Ranges', 'bytes')
  return new Response(slice, { status: 206, statusText: 'Partial Content', headers })
}

async function cachedFile(request) {
  const url = new URL(request.url)
  const cached = (await caches.match(request)) || (await caches.match(url.pathname))
  if (cached) return rangedResponse(request, cached)
  const response = await sameOriginFetch(request)
  await putCache(url.pathname, response)
  return rangedResponse(request, response)
}

async function networkFirstNavigation(request) {
  if (!isDocumentNavigation(request)) {
    try {
      return await cachedFile(request)
    } catch {
      const path = new URL(request.url).pathname
      const cached = (await caches.match(request)) || (await caches.match(path))
      if (cached) return rangedResponse(request, cached)
      return new Response('', { status: 504, statusText: 'Offline' })
    }
  }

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

  if (!sameOrigin) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request))
    return
  }

  if (request.headers.has('range')) {
    event.respondWith(
      cachedFile(request).catch(async () => {
        const path = new URL(request.url).pathname
        const cached = (await caches.match(request)) || (await caches.match(path))
        if (cached) return rangedResponse(request, cached)
        return new Response('', { status: 504, statusText: 'Offline' })
      }),
    )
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
