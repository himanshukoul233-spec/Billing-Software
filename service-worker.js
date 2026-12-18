/* VyaparBook Bazaar Service Worker
 * Provides app-shell caching, offline navigation fallback, and Web Push display.
 * Background push delivery also requires PushManager subscription setup in the app
 * and a secure server-side sender (for example, a Supabase Edge Function).
 */

const CACHE_NAME = 'vyaparbook-bazaar-v2';
const APP_SHELL = [
  './bazaar.html',
  './bazaar-manifest.json',
  './icons/bazaar-192.png',
  './icons/bazaar-512.png',
  './icons/bazaar-512-maskable.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Offline fallback for app navigation; retain the original app-shell behavior.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put('./bazaar.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./bazaar.html'))
    );
  }
});

// Display a push message even when the PWA window is not open.
self.addEventListener('push', event => {
  let payload = {};

  if (event.data) {
    try {
      payload = event.data.json();
    } catch (error) {
      payload = { body: event.data.text() };
    }
  }

  const title = payload.title || payload.notification?.title || 'VyaparBook Bazaar';
  const options = {
    body: payload.body || payload.message || payload.notification?.body || 'Aapke liye ek naya update hai.',
    icon: payload.icon || './icons/bazaar-192.png',
    badge: payload.badge || './icons/bazaar-192.png',
    tag: payload.tag || payload.type || 'vyaparbook-bazaar-update',
    renotify: Boolean(payload.renotify),
    data: {
      url: payload.url || payload.data?.url || './bazaar.html',
      orderId: payload.order_id || payload.orderId || payload.data?.orderId || null,
      type: payload.type || payload.data?.type || 'general'
    }
  };

  if (Array.isArray(payload.actions) && payload.actions.length) {
    options.actions = payload.actions.slice(0, 2);
  }

  event.waitUntil(self.registration.showNotification(title, options));
});

// Open the relevant app page when the user taps a notification.
self.addEventListener('notificationclick', event => {
  event.notification.close();

  const target = new URL(event.notification.data?.url || './bazaar.html', self.location.origin);
  // Do not allow a push payload to navigate the app to an unrelated website.
  const safeUrl = target.origin === self.location.origin ? target.href : new URL('./bazaar.html', self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          return client.focus().then(focusedClient => {
            if ('navigate' in focusedClient && focusedClient.url !== safeUrl) {
              return focusedClient.navigate(safeUrl);
            }
            return focusedClient;
          });
        }
      }
      return self.clients.openWindow(safeUrl);
    })
  );
});

self.addEventListener('notificationclose', event => {
  // Reserved for optional notification-dismissal analytics; no data is sent here.
});
