/* Shared Games service worker: launcher, game pages, and images. */
const CACHE_NAME = "games-offline-v7-dartscricket";
const CACHE_PREFIX = "games-offline-";
const FILES = [
  "index.html", "QWIXXScoreSheet.html", "ScoreSheet.html", "Mahjong.html",
  "CatanIsland1.html", "Darts501.html", "DartsCricket.html", "CatanIsland1Image.png", "RollDiceIcon.png"
];
const scope = new URL(self.registration.scope);
const cachedPaths = new Map(FILES.map(name => {
  const url = new URL(name, scope);
  return [url.pathname, url.href];
}));
cachedPaths.set(scope.pathname, new URL("index.html", scope).href);
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(FILES.map(name => new URL(name, scope).href));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
// Network-first while online, cached copy when disconnected.
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const cacheUrl = cachedPaths.get(url.pathname);
  if (!cacheUrl) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) {
        try { await cache.put(cacheUrl, response.clone()); }
        catch (error) { console.warn("Cache update failed:", error); }
      }
      return response;
    } catch (error) {
      const cached = await cache.match(cacheUrl);
      if (cached) return cached;
      throw error;
    }
  })());
});
