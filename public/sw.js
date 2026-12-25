/* HomeRepairHow cache system (service worker).
 *
 * Everything loads to the reader's browser cache:
 *  - static assets (/_next/static/, fonts, images, icons):
 *    cache-first — repeat visits are instant;
 *  - HTML pages + route data: network-first so content is never
 *    stale, with the cached copy as offline fallback (guides and
 *    pages you have opened keep working with no connection);
 *  - ads (Adsterra), Firebase Auth and every other cross-origin
 *    request: NEVER cached, straight to the network.
 * Bump VERSION to retire old caches on the next visit.
 */
const VERSION = 'hrh-v1';
const STATIC_CACHE = VERSION + '-static';
const PAGES_CACHE = VERSION + '-pages';
const PRECACHE = ['/', '/blog/', '/favicon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES_CACHE)
      .then((cache) =>
        Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => {}))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('hrh-') && key !== STATIC_CACHE && key !== PAGES_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isStaticAsset(url) {
  return (
    url.pathname.startsWith('/_next/static/') ||
    /\.(?:css|js|woff2?|ttf|otf|png|jpe?g|gif|webp|avif|svg|ico)$/.test(url.pathname)
  );
}

function isPageRequest(request, url) {
  return (
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.txt') // Next.js route data for client navigation
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Ads, auth, analytics — anything cross-origin goes straight to
  // the network and is never cached. Same for the worker itself.
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;
  if (/adsterra|highperformanceformat|invoke\.js/i.test(url.href)) return;

  if (isStaticAsset(url)) {
    // Cache-first: hashed build assets never change under a name.
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
    return;
  }

  if (isPageRequest(request, url)) {
    // Network-first: fresh HTML whenever online, cached page when
    // offline — never stale-forever content.
    event.respondWith(
      caches.open(PAGES_CACHE).then(async (cache) => {
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch {
          const cached =
            (await cache.match(request, { ignoreSearch: true })) ||
            (request.mode === 'navigate' ? await cache.match('/') : undefined);
          if (cached) return cached;
          throw new Error('Offline and page not cached yet');
        }
      }),
    );
  }
  // Anything else same-origin: default network handling.
});
