const CACHE_NAME = 'alikhlas-cgv-v2';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.png',
  '/pwa-192.png',
  '/pwa-512.png',
  '/apple-touch-icon.png',
];

function isCacheableStaticResponse(request, response) {
  if (!response || !response.ok || response.status !== 200) return false;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;
  const isCodeAsset = /\.(?:js|mjs|css)$/i.test(url.pathname);
  const contentType = response.headers.get('content-type') || '';
  if (isCodeAsset && contentType.includes('text/html')) return false;
  return true;
}

// Install Event — Pre-cache critical static shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

// Activate Event — Clean up stale caches (including v1)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      ))
      .then(() => self.clients.claim()),
  );
});

// Fetch Event — Network-first for navigation, never cache cross-origin or API calls
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  const url = new URL(request.url);
  // Never intercept cross-origin requests (Supabase, Aladhan, fonts/CDN) or same-origin APIs
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Navigation requests (HTML pages) -> Network first, fallback to cached '/'
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/'))),
    );
    return;
  }

  // Same-origin static assets -> Network first for JS/CSS so deploys never go stale,
  // cache fallback when offline.
  if (/\.(?:js|mjs|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (isCacheableStaticResponse(request, networkResponse)) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request)),
    );
    return;
  }

  // Images/icons -> Cache first with background refresh
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(request)
          .then((networkResponse) => {
            if (isCacheableStaticResponse(request, networkResponse)) {
              caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse));
            }
          })
          .catch(() => {});
        return cachedResponse;
      }

      return fetch(request).then((networkResponse) => {
        if (isCacheableStaticResponse(request, networkResponse)) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return networkResponse;
      });
    }),
  );
});
