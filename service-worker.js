self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('digicon-v1').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/model-builder/model-builder.html',
        '/model-builder/README.md',
        '/bmc-builder/bmc-builder.html',
        '/value-proposition/value-proposition.html',
        '/smuk/smuk.html',
        '/four-basics/four-basics.html',
        '/benchmark/benchmark.html',
        '/service-blueprint/service-blueprint.html',
        '/flowcharts/flowcharts.html',
        '/brand-lab/brand-lab.html',
        '/trust-lab/trust-lab.html',
        '/growth-lab/growth-lab.html',
        '/strategy-lab/strategy-lab.html',
        '/communication-lab/communication-lab.html',
        '/agile-lab/agile-lab.html',
        '/loyalty-matrix/loyalty-matrix.html',
        '/jobs-flow/jobs-flow.html',
        '/touchpoint-phases/touchpoint-phases.html',
        '/cro-lab/cro-lab.html',
        '/double-diamond/double-diamond.html',
        '/manifest.json',
        '/styles.css'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) return response;
      
      return fetch(event.request).then(networkResponse => {
        // Don't cache non-GET requests or non-HTML
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        
        // Clone the response
        const responseToCache = networkResponse.clone();
        
        caches.open('digicon-v1').then(cache => {
          cache.put(event.request, responseToCache);
        });
        
        return networkResponse;
      });
    })
  );
});

self.addEventListener('activate', event => {
  const currentCaches = ['digicon-v1'];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return caches.keys().then(keys => {
        return keys.filter(name => !currentCaches.includes(name));
      });
    }).then(obsoleteCaches => {
      return Promise.all(obsoleteCaches.map(cache => caches.delete(cache)));
    })
  );
});
