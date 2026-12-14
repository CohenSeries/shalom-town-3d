// Cohen's Universe v2.27 service worker — versioned cache, no mixing builds.
// Bump CACHE every release; activate deletes every older cache.
// v2.24: never cache range/video/error responses (quota + 206 safety).
const CACHE = "cohens-universe-v2.27";
const CORE = ["./", "./index.html", "./assets/app.js", "./assets/app.css", "./favicon.svg", "./manifest.webmanifest", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.headers.has("range")) return; // video seeking: network only
  const isVideo = /\.(mp4|webm)$/.test(url.pathname);
  const shell = event.request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/assets/app.js") || url.pathname.endsWith("/assets/app.css") || url.pathname.endsWith("/sw.js");
  const put = (req, res, event) => { if (res && res.ok && !isVideo) { const copy = res.clone(); const write = caches.open(CACHE).then(async (c) => { await c.put(req, copy); const keys = await c.keys(); const evictable = keys.filter((k) => !CORE.some((core) => new URL(k.url).pathname.endsWith(core.replace("./","/")))); if (keys.length > 90) await Promise.all(evictable.slice(0, keys.length - 90).map((k) => c.delete(k))); // v2.27 never evict shell }).catch(() => {}); if (event) event.waitUntil(write); } return res; }; // v2.27 bounded cache, write survives
  event.respondWith(
    (shell ? fetch(event.request, { cache: "no-store" }).then(async (res) => res.ok ? put(event.request, res, event) : (await caches.match(event.request)) || res).catch(() => caches.match(event.request))
           : caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => put(event.request, res, event))))
  );
});
