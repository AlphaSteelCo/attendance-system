/* Service Worker — تەنها بۆ Web Push (هیچ کاشێک ناکات و هیچ فایلێک ناگۆڕێت) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'ئامادەبوونی ڕۆژانە';
  const options = {
    body: data.body || 'تکایە ئامادەبوونی ئەمڕۆ تۆمار بکە',
    tag: 'daily-reminder',      // ئەگەر چەند جار نێردرا، یەک ئاگادارکردنەوە دەمێنێت
    renotify: true,
    dir: 'rtl',
    lang: 'ckb',
    data: { url: data.url || self.registration.scope }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});
