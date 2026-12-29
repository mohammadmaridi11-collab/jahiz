// جاهز: يخزّن اللعبة لتشتغل بدون نت بعد أول فتح
const V = "jahiz-v4";
const CORE = ["./", "./index.html", "./three.min.js", "./loaders.js", "./cockpit.glb?v=3", "./hand.glb", "./cars.glb", "./car-sedan.webp", "./car-hatch.webp", "./car-suv.webp", "./people.bin?v=3", "./env.hdr", "./manifest.json", "./icon-192.png", "./icon-512.png", "./cairo-arabic-400-normal.woff2", "./cairo-arabic-700-normal.woff2", "./cairo-arabic-900-normal.woff2", "./cairo-latin-400-normal.woff2", "./cairo-latin-700-normal.woff2", "./cairo-latin-900-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match("./index.html")))
  );
});
