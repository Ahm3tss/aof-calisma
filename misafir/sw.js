const scope = self.registration.scope;
const prefix = "aof:" + scope + ":";
const V = prefix + "aof-4d8c3273f9", CORE = ["./", "davranis.html", "gunluk.html", "hukuk-temel.html", "idare.html", "iktisat.html", "index.html", "ingilizce.html", "siyasi-tarih.html", "uluslararasi-hukuk.html", "uluslararasi-politika.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const obsolete = (await caches.keys()).filter(k => k.startsWith(prefix) && k !== V);
  await Promise.all(obsolete.map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(scope) || r.url.startsWith(scope + "misafir/")) return;
  e.respondWith((async () => {
    const cache = await caches.open(V);
    return (await cache.match(r, { ignoreSearch: true })) || fetch(r);
  })());
});
