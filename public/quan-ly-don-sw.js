// Chỉ để hiện thông báo nhắc giờ giao (Android bắt buộc có service worker) và mở lại trang khi bấm vào thông báo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = all.find((c) => c.url.includes('/quan-ly-don'));
    if (open) await open.focus();
    else await self.clients.openWindow('/quan-ly-don');
  })());
});
