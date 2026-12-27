// Offline cache. Bump VERSION after updating files so phones fetch the new copy.
const VERSION = "steadyrise-v11-icon251";
const CORE = ["./", "./index.html", "./shim.js", "./manifest.webmanifest", "./rise-mint-192.png", "./rise-mint-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("steadyrise-v") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.href.startsWith(self.registration.scope)) {
    // network first, fall back to cache when offline
    e.respondWith(fetch(e.request).then(r => { if(r.ok){const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));} return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
  } else if (isFont) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res; })));
  }
});
