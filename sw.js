/* Shared offline service worker for Games-main / GitHub Games folder.
 * Put this sw.js beside each HTML page. Paths are relative to its scope,
 * so it works in a GitHub Pages repository subdirectory.
 * When releasing a new bundled set of games, increment CACHE_NAME.
 */
const CACHE_NAME = "games-offline-v1";
const CACHE_PREFIX = "games-offline-";

// Exact filenames taken from the GitHub Games archive (case-sensitive).
const FILES = [
  "index.html",
  "ScoreSheet.html",
  "QWIXXScoreSheet.html",
  "CatanIsland1.html",
  "CatanIsland1Image.png",
  "Mahjong.html"
];

const SCOPE_URL = new URL(self.registration.scope);
const APP_URLS = new Map(
  FILES.map((file) => {
    const url = new URL(file, SCOPE_URL);
    return [url.pathname, url.href];
  })
);

// A user may open the Games directory without explicitly typing index.html.
APP_URLS.set(SCOPE_URL.pathname, new URL("index.html", SCOPE_URL).href);

// Precache the core app HTML and Catan background image on first online visit.
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(FILES.map((file) => new URL(file, SCOPE_URL).href));
      await self.skipWaiting();
    })()
  );
});

// Remove only obsolete versions of this *shared* cache.
// Don't touch separate games' saved data in localStorage.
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

// Network-first when connected; cache fallback for Airplane Mode.
// Only intercept our known game resources. The filenames must match GitHub.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== SCOPE_URL.origin) return;
  const cacheUrl = APP_URLS.get(url.pathname);
  if (!cacheUrl) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        try {
          await cache.put(cacheUrl, response.clone());
        } catch (error) {
          console.warn("Could not update Games offline copy:", error);
        }
      }
      return response;
    } catch (error) {
      const cached = await cache.match(cacheUrl);
      if (cached) return cached;
      throw error;
    }
  })());
});
