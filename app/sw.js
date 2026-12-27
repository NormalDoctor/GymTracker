// Runs the installed app from the device. Everything is answered from the copy stored there, never from the network.
// Going online happens in two cases only, both started by you: the first visit, which stores the app (js/update.js does that),
// and "Check for updates" in Settings. Those requests carry "?online".
//
// Keep this file as it is whenever possible. Browsers look for a new one by themselves now and then, and that is the only
// thing they look at: the app itself never changes until you update it.
const APP = 'gymtracker-app-', NOW = 'gymtracker-now';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.searchParams.has('online')) return;
  e.respondWith(answer(e.request, url));
});

async function answer(request, url) {
  const page = request.mode === 'navigate', path = url.origin + url.pathname, now = await caches.open(NOW).then(c => c.match('version')).then(r => r && r.json()).catch(() => null);
  if (now) {
    const cache = await caches.open(APP + now.now), hit = await cache.match(path) || (page && await cache.match('./'));
    if (hit) return hit;
    if (!page) return new Response('', { status: 404 });
  }
  return fetch(request);                                            // Nothing stored yet
}
