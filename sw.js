const scope = self.registration.scope;
const prefix = "aof:" + scope + ":";
const V = prefix + "aof-52d625788a", CORE = ["./", "davranis.html", "gunluk.html", "hukuk-temel.html", "idare.html", "iktisat.html", "index.html", "ingilizce.html", "siyasi-tarih.html", "uluslararasi-hukuk.html", "uluslararasi-politika.html", "manifest.json", "icon-192.png", "icon-512.png", "assets/inf/hukuk-temel-u1-p1.bin", "assets/inf/hukuk-temel-u2-p1.bin", "assets/inf/hukuk-temel-u2-p2.bin", "assets/inf/hukuk-temel-u3-p1.bin", "assets/inf/hukuk-temel-u4-p1.bin", "assets/inf/hukuk-temel-u4-p2.bin", "assets/inf/hukuk-temel-u5-p1.bin", "assets/inf/hukuk-temel-u6-p1.bin", "assets/inf/hukuk-temel-u6-p2.bin", "assets/inf/hukuk-temel-u7-p1.bin", "assets/inf/hukuk-temel-u7-p2.bin", "assets/inf/hukuk-temel-u8-p1.bin", "assets/inf/hukuk-temel-u8-p2.bin", "assets/inf/iktisat-u1-p1.bin", "assets/inf/iktisat-u1-p2.bin", "assets/inf/iktisat-u1-p3.bin", "assets/inf/iktisat-u1-p4.bin", "assets/inf/iktisat-u1-p5.bin", "assets/inf/iktisat-u2-p1.bin", "assets/inf/iktisat-u2-p2.bin", "assets/inf/iktisat-u2-p3.bin", "assets/inf/iktisat-u2-p4.bin", "assets/inf/iktisat-u2-p5.bin", "assets/inf/iktisat-u2-p6.bin", "assets/inf/iktisat-u3-p1.bin", "assets/inf/iktisat-u3-p2.bin", "assets/inf/iktisat-u3-p3.bin", "assets/inf/iktisat-u4-p1.bin", "assets/inf/iktisat-u4-p2.bin", "assets/inf/iktisat-u4-p3.bin", "assets/inf/iktisat-u4-p4.bin", "assets/inf/iktisat-u5-p1.bin", "assets/inf/iktisat-u5-p2.bin", "assets/inf/iktisat-u5-p3.bin", "assets/inf/iktisat-u6-p1.bin", "assets/inf/iktisat-u6-p2.bin", "assets/inf/iktisat-u6-p3.bin", "assets/inf/iktisat-u6-p4.bin", "assets/inf/iktisat-u7-p1.bin", "assets/inf/iktisat-u7-p2.bin", "assets/inf/iktisat-u7-p3.bin", "assets/inf/iktisat-u7-p4.bin", "assets/inf/iktisat-u7-p5.bin"];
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
