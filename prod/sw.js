/* خدمة العمل + إشعارات OneSignal */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
/* عيادة د. عمرو — خدمة العمل بدون إنترنت */
var CACHE = 'eyaada-v69' + (self.registration.scope.indexOf('/prod/') >= 0 ? '-prod' : '-demo');
var ASSETS = [
  './', './index.html', './styles.css?v=69', './engine.js?v=69', './app.js?v=69',
  './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './icon-maskable-512.png', './icon-mark.png', './mido.jpg', './apple-touch-icon.png', './favicon.ico', './favicon-32.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASSETS.map(function (url) {
      return fetch(new Request(url, { cache: 'reload' })).then(function (res) {
        if (!res) return;
        if (res.ok || res.type === 'opaque') {
          /* صفحات البداية بتتخزن كمان بمفتاح المجلد نفسه عشان الأوفلاين يلاقيها */
          var isIndex = url === './' || url === './index.html';
          if (isIndex) {
            var dirUrl = new URL('./', self.registration.scope).href;
            var idxUrl = new URL('./index.html', self.registration.scope).href;
            return Promise.all([c.put(dirUrl, res.clone()), c.put(idxUrl, res.clone()), c.put(url, res.clone())]);
          }
          return c.put(url, res);
        }
      }).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf('http') !== 0) return;
  if (req.mode === 'navigate') {
    /* كل صفحة بترجع لنسختها هي وقت انقطاع النت — مش لصفحة تانية على نفس الأصل */
    var ownIndex = new URL('./index.html', req.url).href;
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, res.clone()); c.put(ownIndex, copy); });
      return res;
    }).catch(function () {
      var ownDir = new URL('./', req.url).href;
      return caches.match(req).then(function (hit) {
        return hit || caches.match(ownIndex).then(function (h2) {
          return h2 || caches.match(ownDir).then(function (h3) { return h3 || caches.match('./index.html'); });
        });
      });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./index.html');
  }));
});
