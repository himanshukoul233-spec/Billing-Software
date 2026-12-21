
/* Vyapar Book Bazaar - Service Worker */

const CACHE_NAME = "vyapar-book-bazaar-v3";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// Activate
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Offline support
self.addEventListener("fetch", event => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, copy);
            });
          }
          return response;
        })
        .catch(async () => {
          return (
            await caches.match(request) ||
            await caches.match("./index.html") ||
            await caches.match("./")
          );
        })
    );
  }
});

// Push notification
self.addEventListener("push", event => {
  let payload = {};

  if (event.data) {
    try {
      payload = event.data.json();
    } catch (error) {
      payload = { body: event.data.text() };
    }
  }

  const title =
    payload.title ||
    payload.notification?.title ||
    "Vyapar Book Bazaar";

  const options = {
    body:
      payload.body ||
      payload.message ||
      payload.notification?.body ||
      "Aapke liye ek naya update hai.",

    icon: "./icon-192.png",
    badge: "./icon-192.png",

    tag: payload.tag || "vyapar-book-bazaar",
    renotify: true,

    data: {
      url: payload.url || "./",
      orderId: payload.order_id || payload.orderId || null
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification click
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const requestedUrl = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  );

  const targetUrl =
    requestedUrl.origin === self.location.origin
      ? requestedUrl.href
      : new URL("./", self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async clients => {
      for (const client of clients) {
        if ("focus" in client) {
          await client.focus();

          if ("navigate" in client) {
            return client.navigate(targetUrl);
          }

          return client;
        }
      }

      return self.clients.openWindow(targetUrl);
    })
  );
});
