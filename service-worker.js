// Digicon Games service worker.
//
// Offline: every game page is precached on install, so the whole site
// works with no connection once it has been visited online once.
//
// Online updates: page navigations are network-first, so whenever there
// is connectivity the freshest HTML from GitHub Pages is served (and
// stored in the cache). Static assets (icons, manifest) use
// stale-while-revalidate: served instantly from cache, refreshed in the
// background for the next visit.
//
// All URLs are relative to this file, so the worker works under the
// GitHub Pages project path (/digicon-games/) as well as locally or on a
// custom domain. Bump CACHE_VERSION when the precache list or the
// strategy changes; old caches are deleted on activate.

const CACHE_VERSION = 'digicon-v8';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './agile-lab/agile-lab.html',
  './benchmark/benchmark.html',
  './bmc-builder/bmc-builder.html',
  './brand-lab/brand-lab.html',
  './communication-lab/communication-lab.html',
  './cro-lab/cro-lab.html',
  './cro-principles/cro-principles.html',
  './data-model/data-model.html',
  './double-diamond/double-diamond.html',
  './ai-agents/ai-agents.html',
  './flowcharts/flowcharts.html',
  './four-basics/four-basics.html',
  './growth-lab/growth-lab.html',
  './jobs-flow/jobs-flow.html',
  './loyalty-matrix/loyalty-matrix.html',
  './model-builder/model-builder.html',
  './model-builder-write/model-builder-write.html',
  './model-quiz/model-quiz.html',
  './service-blueprint/service-blueprint.html',
  './smuk/smuk.html',
  './strategy-lab/strategy-lab.html',
  './system-chain/system-chain.html',
  './system-landscape/system-landscape.html',
  './touchpoint-phases/touchpoint-phases.html',
  './trust-lab/trust-lab.html',
  './value-proposition/value-proposition.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => Promise.allSettled(
        PRECACHE_URLS.map(url => cache.add(url))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names
          .filter(name => name.startsWith('digicon-') && name !== CACHE_VERSION)
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // Network-first for pages: fresh HTML when online, cache when offline.
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request, { ignoreSearch: true });
          return cached || caches.match('./index.html', { ignoreSearch: true });
        })
    );
    return;
  }

  // Stale-while-revalidate for static assets.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached => {
      const network = fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
