const CACHE_NAME = 'vyaparbook-bazaar-v1';
const APP_SHELL = ['./bazaar.html', './bazaar-manifest.json', './icons/bazaar-192.png', './icons/bazaar-512.png', './icons/bazaar-512-maskable.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put('./bazaar.html', copy));
      return response;
    }).catch(() => caches.match('./bazaar.html')));
  }
});
