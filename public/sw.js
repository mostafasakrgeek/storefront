const CACHE_NAME = 'storefront-cache-v2';
const OFFLINE_URL = '/offline.html';
const HOME_URL = '/';
const APP_SHELL_CACHE = 'storefront-app-shell-v1';
const RUNTIME_CACHE = 'storefront-runtime-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([OFFLINE_URL, HOME_URL]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const allowedCaches = [CACHE_NAME, APP_SHELL_CACHE, RUNTIME_CACHE];
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => !allowedCaches.includes(key)).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const request = event.request;
  const url = new URL(request.url);
  const acceptHeader = request.headers.get('accept') || '';
  const isNavigation = request.mode === 'navigate' || acceptHeader.includes('text/html');
  const isSameOrigin = url.origin === self.location.origin;
  const isNextStatic = isSameOrigin && url.pathname.startsWith('/_next/static/');
  const isPublicStatic =
    isSameOrigin &&
    /\.(?:js|css|png|jpg|jpeg|svg|webp|gif|ico|woff|woff2|ttf|eot)$/i.test(url.pathname);

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response && response.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const cachedPage = await cache.match(request);
          if (cachedPage) return cachedPage;

          const cachedHome = await cache.match(HOME_URL);
          if (cachedHome) return cachedHome;

          return cache.match(OFFLINE_URL);
        })
    );
    return;
  }

  // App-shell assets: cache-first for fastest startup and offline support.
  if (isNextStatic || isPublicStatic) {
    event.respondWith(
      caches.open(APP_SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;

        try {
          const response = await fetch(request);
          if (response && response.status === 200) {
            cache.put(request, response.clone());
          }
          return response;
        } catch {
          const fallbackHome = await caches.match(HOME_URL);
          return fallbackHome || caches.match(OFFLINE_URL);
        }
      })
    );
    return;
  }

  // Same-origin runtime requests: stale-while-revalidate.
  if (isSameOrigin) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(async () => cached || caches.match(OFFLINE_URL));

        return cached || networkFetch;
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') return response;
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseToCache));
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const cachedHome = await cache.match(HOME_URL);
          return cachedHome || cache.match(OFFLINE_URL);
        });
    })
  );
});
