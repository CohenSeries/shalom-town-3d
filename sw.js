// Cohen's Universe v2.25 service worker — versioned cache, no mixing builds.
// Bump CACHE every release; activate deletes every older cache.
// v2.24: never cache range/video/error responses (quota + 206 safety).
const CACHE = "cohens-universe-v2.25";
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
  const put = (req, res) => { if (res && res.ok && !isVideo) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); } return res; };
  event.respondWith(
    (shell ? fetch(event.request, { cache: "no-store" }).then((res) => put(event.request, res)).catch(() => caches.match(event.request))
           : caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => put(event.request, res))))
  );
});
