const scope = self.registration.scope;
const prefix = "aof:" + scope + ":";
const V = prefix + "aof-e345f1c55e", CORE = ["./", "davranis.html", "gunluk.html", "hukuk-temel.html", "idare.html", "iktisat.html", "index.html", "ingilizce.html", "siyasi-tarih.html", "uluslararasi-hukuk.html", "uluslararasi-politika.html", "manifest.json", "icon-192.png", "icon-512.png", "assets/inf/hukuk-temel-u1-p1.bin", "assets/inf/hukuk-temel-u2-p1.bin", "assets/inf/hukuk-temel-u2-p2.bin", "assets/inf/hukuk-temel-u3-p1.bin", "assets/inf/hukuk-temel-u4-p1.bin", "assets/inf/hukuk-temel-u4-p2.bin", "assets/inf/hukuk-temel-u5-p1.bin", "assets/inf/hukuk-temel-u6-p1.bin", "assets/inf/hukuk-temel-u6-p2.bin", "assets/inf/hukuk-temel-u7-p1.bin", "assets/inf/hukuk-temel-u7-p2.bin", "assets/inf/hukuk-temel-u8-p1.bin", "assets/inf/hukuk-temel-u8-p2.bin", "assets/inf/iktisat-u1-p1.bin", "assets/inf/iktisat-u1-p2.bin", "assets/inf/iktisat-u1-p3.bin", "assets/inf/iktisat-u1-p4.bin", "assets/inf/iktisat-u1-p5.bin", "assets/inf/iktisat-u2-p1.bin", "assets/inf/iktisat-u2-p2.bin", "assets/inf/iktisat-u2-p3.bin", "assets/inf/iktisat-u2-p4.bin", "assets/inf/iktisat-u2-p5.bin", "assets/inf/iktisat-u2-p6.bin", "assets/inf/iktisat-u3-p1.bin", "assets/inf/iktisat-u3-p2.bin", "assets/inf/iktisat-u3-p3.bin", "assets/inf/iktisat-u4-p1.bin", "assets/inf/iktisat-u4-p2.bin", "assets/inf/iktisat-u4-p3.bin", "assets/inf/iktisat-u4-p4.bin", "assets/inf/iktisat-u5-p1.bin", "assets/inf/iktisat-u5-p2.bin", "assets/inf/iktisat-u5-p3.bin", "assets/inf/iktisat-u6-p1.bin", "assets/inf/iktisat-u6-p2.bin", "assets/inf/iktisat-u6-p3.bin", "assets/inf/iktisat-u6-p4.bin", "assets/inf/iktisat-u7-p1.bin", "assets/inf/iktisat-u7-p2.bin", "assets/inf/iktisat-u7-p3.bin", "assets/inf/iktisat-u7-p4.bin", "assets/inf/iktisat-u7-p5.bin", "assets/inf/history-1-extra.jpg.bin", "assets/inf/history-1.jpg.bin", "assets/inf/history-1-0.wav.bin", "assets/inf/history-1-1.wav.bin", "assets/inf/history-1-2.wav.bin", "assets/inf/history-2.jpg.bin", "assets/inf/history-2-0.wav.bin", "assets/inf/history-2-1.wav.bin", "assets/inf/history-2-2.wav.bin", "assets/inf/history-3.jpg.bin", "assets/inf/history-3-0.wav.bin", "assets/inf/history-3-1.wav.bin", "assets/inf/history-3-2.wav.bin", "assets/inf/history-4.jpg.bin", "assets/inf/history-4-0.wav.bin", "assets/inf/history-4-1.wav.bin", "assets/inf/history-4-2.wav.bin", "assets/inf/history-5.jpg.bin", "assets/inf/history-5-0.wav.bin", "assets/inf/history-5-1.wav.bin", "assets/inf/history-5-2.wav.bin", "assets/inf/history-6.jpg.bin", "assets/inf/history-6-0.wav.bin", "assets/inf/history-6-1.wav.bin", "assets/inf/history-6-2.wav.bin", "assets/inf/history-7.jpg.bin", "assets/inf/history-7-0.wav.bin", "assets/inf/history-7-1.wav.bin", "assets/inf/history-7-2.wav.bin", "assets/inf/history-8.jpg.bin", "assets/inf/history-8-0.wav.bin", "assets/inf/history-8-1.wav.bin", "assets/inf/history-8-2.wav.bin"];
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
