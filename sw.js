// Cohen's Universe v1.9 service worker — same-origin static cache only.
// Bump CACHE on every release so players never stay on a stale build.
const CACHE = "cohens-universe-v1.9";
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
  // Network-first for the shell so updates land; cache-first for media/models.
  const shell = event.request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/assets/app.js") || url.pathname.endsWith("/assets/app.css");
  event.respondWith(
    (shell ? fetch(event.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(event.request, copy)); return res; }).catch(() => caches.match(event.request))
           : caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(event.request, copy)); return res; })))
  );
});
