// Ask the host to revalidate HTML on each visit. Leave media and other assets
// to the browser's normal cache, including range requests for videos.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' && event.request.method === 'GET') {
    event.respondWith(fetch(event.request, { cache: 'no-cache' }));
  }
});
