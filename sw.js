/*
 * RestoPilot service worker
 * -------------------------
 * - Precaches the app shell (HTML, CSS, JS bundle, manifest and menu images)
 *   so the app and QR menu can start offline even after a cold reload.
 * - Uses network-first for navigations (fresh index when online, cached shell
 *   when offline) and stale-while-revalidate for same-origin static assets.
 * - Never intercepts cross-origin requests (Firebase, Google Fonts, ...) or
 *   non-GET requests so authentication and Firestore keep working normally.
 *
 * Bump CACHE_VERSION when deploying a new app shell so old caches are purged.
 */
const CACHE_PREFIX = 'restopilot-';
const CACHE_VERSION = 'v5-2026-12-22';
const CACHE_NAME = CACHE_PREFIX + 'shell-' + CACHE_VERSION;
const NETWORK_TIMEOUT_MS = 4500;

const CORE_SHELL_PATHS = [
  'index.html',
  'styles.css',
  'app.bundle.js',
  'manifest.webmanifest',
];

// Optional menu images are precached too; a missing image must never prevent
// the service worker installation (they are also cached at runtime).
const OPTIONAL_PRECACHE_PATHS = [
  'assets/menu/salade-cesar.jpg',
  'assets/menu/soupe-du-jour.jpg',
  'assets/menu/bruschetta.jpg',
  'assets/menu/burger-maison.jpg',
  'assets/menu/poulet-roti.jpg',
  'assets/menu/pates-carbonara.jpg',
  'assets/menu/saumon-grille.jpg',
  'assets/menu/pizza-margherita.jpg',
  'assets/menu/tiramisu.jpg',
  'assets/menu/creme-brulee.jpg',
  'assets/menu/citronnade.jpg',
  'assets/menu/cafe.jpg',
];

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

function cacheKeyFor(request) {
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  return url.href;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const coreRequests = CORE_SHELL_PATHS.map((path) => new Request(scopeUrl(path), { cache: 'reload' }));
    await cache.addAll(coreRequests);
    await Promise.all(OPTIONAL_PRECACHE_PATHS.map(async (path) => {
      try {
        const response = await fetch(new Request(scopeUrl(path), { cache: 'reload' }));
        if (response && response.ok) await cache.put(scopeUrl(path), response);
      } catch (error) {
        // Ignore individual image failures; runtime caching will retry.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

async function fetchWithTimeout(request) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(CACHE_NAME);
  const indexKey = scopeUrl('index.html');
  try {
    const response = await fetchWithTimeout(request);
    if (response && response.ok) {
      cache.put(indexKey, response.clone()).catch(() => {});
      return response;
    }
    throw new Error('HTTP ' + (response ? response.status : 0));
  } catch (error) {
    const cached = await cache.match(indexKey);
    if (cached) return cached;
    return Response.error();
  }
}

async function staleWhileRevalidate(event, request) {
  const cache = await caches.open(CACHE_NAME);
  const key = cacheKeyFor(request);
  const cached = await cache.match(key);
  const network = fetch(request).then((response) => {
    if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
      cache.put(key, response.clone()).catch(() => {});
    }
    return response;
  });
  if (cached) {
    event.waitUntil(network.catch(() => {}));
    return cached;
  }
  try {
    return await network;
  } catch (error) {
    return cached || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === scopeUrl('sw.js').replace(self.location.origin, '')) return;
  if (request.headers.has('range')) return;
  if (request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(networkFirstNavigation(request));
    return;
  }
  event.respondWith(staleWhileRevalidate(event, request));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const allClients = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of allClients) {
      if ('focus' in client) return client.focus();
    }
    if (clients.openWindow) return clients.openWindow('./index.html');
  })());
});
