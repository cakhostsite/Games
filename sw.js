/* QWIXX Score Sheet offline support.
 * Place sw.js in the SAME folder as QwixxScoreSheet.html.
 * Scope and asset paths are relative so GitHub Pages project sites work.
 * Update CACHE_NAME when changing the offline deployment policy.
 */

const CACHE_NAME = "qwixx-offline-v1";
const CACHE_PREFIX = "qwixx-offline-";
const PAGE_URL = new URL("./QwixxScoreSheet.html", self.registration.scope).href;

// Installation succeeds only if a usable copy of the app is cached.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.add(PAGE_URL))
      .then(() => self.skipWaiting())
  );
});

// Keep unrelated caches and website data untouched.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

// Handle only the QWIXX HTML file. Leave every other request to the browser.
// Prefer an updated online copy; fall back to the cached HTML in Airplane Mode.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  const appUrl = new URL(PAGE_URL);

  if (request.method !== "GET" || url.origin !== appUrl.origin ||
      url.pathname !== appUrl.pathname) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok && response.type === "basic") {
          // Reopening online refreshes the offline HTML copy.
          try {
            await cache.put(PAGE_URL, response.clone());
          } catch (cacheError) {
            // An unavailable cache must not prevent online gameplay.
            console.warn("Could not refresh offline copy:", cacheError);
          }
        }
        return response;
      } catch (error) {
        const copy = await cache.match(PAGE_URL);
        if (copy) return copy;
        throw error;
      }
    })()
  );
});
