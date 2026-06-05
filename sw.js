self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
self.addEventListener('activate', () => self.clients.claim());
