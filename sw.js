// Offline cache for the training log. Bump VERSION when you upload a new index.html.
const VERSION = "8";
const CACHE = "lift-log-" + VERSION;
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
// A new version takes its files straight from the server, never from the browser's own HTTP cache.
// Otherwise an update can be filled with the previous version's page and look like it did not arrive.
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => fetch(u, { cache: "reload" }).then(res => {
    if (!res || !res.ok) throw new Error("could not fetch " + u);
    return c.put(u, res);
  })))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Serve from the phone first (works with no signal); check with the server in the background when online.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req.url, { cache: "no-cache" }).then(res => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || (req.mode === "navigate" ? c.match("./index.html") : Response.error());
  }));
});
