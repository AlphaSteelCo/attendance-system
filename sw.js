/* Service Worker — تەنها بۆ Web Push (هیچ کاشێک ناکات و هیچ فایلێک ناگۆڕێت) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  const title = data.title || '📋 ئامادەبوونی ڕۆژانە';
  const base = self.registration.scope;
  const options = {
    body: data.body || 'تکایە ئامادەبوونی ئەمڕۆ تۆمار بکە',
    icon:  new URL('icon-512.png', base).href,   // وێنەی گەورە لای ڕاست
    badge: new URL('badge-96.png', base).href,   // ئایکۆنی بچووکی سپی لە شریتی سەرەوە (دەبێت ڕەنگی تاک و باکگراوندی شەفاف بێت)
    vibrate: [200, 100, 200],                    // لەرینەوە
    tag: 'daily-reminder',      // ئەگەر چەند جار نێردرا، یەک ئاگادارکردنەوە دەمێنێت
    renotify: true,
    dir: 'rtl',
    lang: 'ckb',
    timestamp: Date.now(),
    actions: [{ action: 'open', title: '📝 تۆمارکردن' }],
    data: { url: data.url || base }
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
