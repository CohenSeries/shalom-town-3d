// Cohen's Universe v2.37 service worker — versioned cache, no mixing builds.
// Bump CACHE every release; activate deletes older shell caches.
// v2.30: Bible volumes keep their own persistent cache (cohens-bible-v2, bumped so corrected volumes replace stale cached ones)
// so shell updates never force re-downloading volumes already read.
// v2.24: never cache range/video/error responses (quota + 206 safety).
const CACHE = "cohens-universe-v2.37";
const BIBLE_CACHE = "cohens-bible-v2";
const CORE = ["./", "./index.html", "./assets/app.js", "./assets/app.css", "./favicon.svg", "./manifest.webmanifest", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png"];
self.addEventListener("install", (event) => {
  // v2.37 critical shell must cache before this worker may replace a
  // working offline version; optional icons may fail without blocking.
  const CRITICAL = ["./index.html", "./assets/app.js", "./assets/app.css"];
  event.waitUntil(caches.open(CACHE).then(async (cache) => {
    await Promise.all(CRITICAL.map((u) => cache.add(u)));
    await Promise.allSettled(CORE.filter((u) => !CRITICAL.includes(u)).map((u) => cache.add(u)));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== BIBLE_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.headers.has("range")) return; // video seeking: network only
  const isVideo = /\.(mp4|webm)$/.test(url.pathname);
  const isBible = /\/assets\/bible\/vol-\d+\.json\.gz$/.test(url.pathname);
  const shell = event.request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/assets/app.js") || url.pathname.endsWith("/assets/app.css") || url.pathname.endsWith("/sw.js");
  const put = (req, res, event) => { if (res && res.ok && !isVideo) { const copy = res.clone(); const write = caches.open(CACHE).then(async (c) => { await c.put(req, copy); const keys = await c.keys(); const evictable = keys.filter((k) => !CORE.some((core) => new URL(k.url).pathname.endsWith(core.replace("./","/")))); if (keys.length > 90) await Promise.all(evictable.slice(0, keys.length - 90).map((k) => c.delete(k))); // v2.27 never evict shell }).catch(() => {}); if (event) event.waitUntil(write); } return res; }; // v2.27 bounded cache, write survives
  if (isBible) {
    event.respondWith(caches.open(BIBLE_CACHE).then(async (cache) => {
      const hit = await cache.match(event.request);
      if (hit) return hit;
      const res = await fetch(event.request);
      if (res.ok) event.waitUntil(cache.put(event.request, res.clone()).catch(() => {}));
      return res;
    }));
    return;
  }
  event.respondWith(
    (shell ? fetch(event.request, { cache: "no-store" }).then(async (res) => res.ok ? put(event.request, res, event) : (await caches.match(event.request, { ignoreSearch: true })) || (event.request.mode === "navigate" ? await caches.match("./index.html") : res)).catch(async () => (await caches.match(event.request, { ignoreSearch: true })) || (event.request.mode === "navigate" ? caches.match("./index.html") : undefined)) // v2.36 offline deep-link/query fallback
           : caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => put(event.request, res, event))))
  );
});
