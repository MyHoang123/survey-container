// const CACHE_NAME = "pwa-cache-v1";

// const urlsToCache = [
//   "/",
//   "/index.html"
// ];

// // cài service worker
// self.addEventListener("install", (event) => {
//   console.log("Service Worker installing...");

//   event.waitUntil(
//     caches.open(CACHE_NAME).then((cache) => {
//       return cache.addAll(urlsToCache);
//     })
//   );
// });

// // kích hoạt
// self.addEventListener("activate", (event) => {
//   console.log("Service Worker activated");
// });

// // intercept request
// self.addEventListener("fetch", (event) => {
//   event.respondWith(
//     caches.match(event.request).then((response) => {
//       return response || fetch(event.request);
//     })
//   );
// });


self.addEventListener('install', (event) => {
  console.log('Service Worker installed');
  self.skipWaiting(); // activate luôn
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activated');
  return self.clients.claim();
});

// 🔥 Nhận push từ server
self.addEventListener('push', function (event) {
  console.log('Push received');

  let data = {};
  try {
    data = event.data.json();
  } catch (e) {
    data = { title: 'Thông báo', body: event.data.text() };
  }

  const title = data.title || 'Thông báo mới';
  const options = {
    body: data.body || 'Bạn có thông báo mới',
    icon: '/LogoITCcorp-512.png', // nhớ để file này trong public
    // badge: '/badge.png', // optional
    data: data.url || '/', // dùng khi click
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// 🔥 Khi user click notification
self.addEventListener('notificationclick', function (event) {
  event.notification.close();

  const url = event.notification.data || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url === url && 'focus' in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(url);
        }
      })
  );
});