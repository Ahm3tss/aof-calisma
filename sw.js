const scope = self.registration.scope;
const prefix = "aof:" + scope + ":";
const FILMS = "aof-films:" + scope;
const FILM_URLS = new Set(["assets/inf/documentary-davranis-1.bin?v=4c056213916dff4f5cae", "assets/inf/documentary-idare-1.bin?v=b2056f39ef522b4ca81c", "assets/inf/documentary-iktisat-1.bin?v=70d73c270abce9c77b31", "assets/inf/documentary-hukuk-temel-1.bin?v=502330a7449edb0b5f75", "assets/inf/documentary-uluslararasi-hukuk-1.bin?v=43ea5b314ccc6734cf6b", "assets/inf/documentary-uluslararasi-politika-1.bin?v=12512be9274d1d20c47f", "assets/inf/documentary-ingilizce-1.bin?v=ff43cf8ae73f6b86d2a1", "assets/inf/documentary-siyasi-tarih-1.bin?v=4d1fcc8a1c850506582a", "assets/inf/documentary-davranis-2.bin?v=6462577f1c474a901886", "assets/inf/documentary-idare-2.bin?v=9705c408883895b3a908", "assets/inf/documentary-iktisat-2.bin?v=bb589d4766fe347a4477", "assets/inf/documentary-hukuk-temel-2.bin?v=76c05970c236151c241f", "assets/inf/documentary-uluslararasi-hukuk-2.bin?v=0b68ab4598d96692f28e", "assets/inf/documentary-uluslararasi-politika-2.bin?v=fd14a9e1509932a56f37", "assets/inf/documentary-ingilizce-2.bin?v=1a380d3cc16d895168a4", "assets/inf/documentary-siyasi-tarih-2.bin?v=7a0a84dd8ca41c1baf6f", "assets/inf/documentary-davranis-3.bin?v=b2ff04c87506d928e413", "assets/inf/documentary-idare-3.bin?v=05cb6c40ea1584583fa1", "assets/inf/documentary-iktisat-3.bin?v=bb2bd2de4c5f3ad78028", "assets/inf/documentary-hukuk-temel-3.bin?v=3d3730ada18261234c2a", "assets/inf/documentary-uluslararasi-hukuk-3.bin?v=f9276505f0f9dc213726", "assets/inf/documentary-uluslararasi-politika-3.bin?v=331f163d917ee41204af", "assets/inf/documentary-ingilizce-3.bin?v=bf7c2e42a7109430be5c", "assets/inf/documentary-siyasi-tarih-3.bin?v=84ae2f3e2e97465140fe"].map(path => new URL(path, scope).href));
const V = prefix + "aof-4603a95cde", CORE = ["./", "davranis.html", "gunluk.html", "hukuk-temel.html", "idare.html", "iktisat.html", "index.html", "ingilizce.html", "siyasi-tarih.html", "uluslararasi-hukuk.html", "uluslararasi-politika.html", "manifest.json", "icon-192.png", "icon-512.png", "assets/inf/hukuk-temel-u1-p1.bin", "assets/inf/hukuk-temel-u2-p1.bin", "assets/inf/hukuk-temel-u2-p2.bin", "assets/inf/hukuk-temel-u3-p1.bin", "assets/inf/hukuk-temel-u4-p1.bin", "assets/inf/hukuk-temel-u4-p2.bin", "assets/inf/hukuk-temel-u5-p1.bin", "assets/inf/hukuk-temel-u6-p1.bin", "assets/inf/hukuk-temel-u6-p2.bin", "assets/inf/hukuk-temel-u7-p1.bin", "assets/inf/hukuk-temel-u7-p2.bin", "assets/inf/hukuk-temel-u8-p1.bin", "assets/inf/hukuk-temel-u8-p2.bin", "assets/inf/iktisat-u1-p1.bin", "assets/inf/iktisat-u1-p2.bin", "assets/inf/iktisat-u1-p3.bin", "assets/inf/iktisat-u1-p4.bin", "assets/inf/iktisat-u1-p5.bin", "assets/inf/iktisat-u2-p1.bin", "assets/inf/iktisat-u2-p2.bin", "assets/inf/iktisat-u2-p3.bin", "assets/inf/iktisat-u2-p4.bin", "assets/inf/iktisat-u2-p5.bin", "assets/inf/iktisat-u2-p6.bin", "assets/inf/iktisat-u3-p1.bin", "assets/inf/iktisat-u3-p2.bin", "assets/inf/iktisat-u3-p3.bin", "assets/inf/iktisat-u4-p1.bin", "assets/inf/iktisat-u4-p2.bin", "assets/inf/iktisat-u4-p3.bin", "assets/inf/iktisat-u4-p4.bin", "assets/inf/iktisat-u5-p1.bin", "assets/inf/iktisat-u5-p2.bin", "assets/inf/iktisat-u5-p3.bin", "assets/inf/iktisat-u6-p1.bin", "assets/inf/iktisat-u6-p2.bin", "assets/inf/iktisat-u6-p3.bin", "assets/inf/iktisat-u6-p4.bin", "assets/inf/iktisat-u7-p1.bin", "assets/inf/iktisat-u7-p2.bin", "assets/inf/iktisat-u7-p3.bin", "assets/inf/iktisat-u7-p4.bin", "assets/inf/iktisat-u7-p5.bin", "assets/inf/tutor-davranis-0.mp3.bin", "assets/inf/tutor-davranis-1.mp3.bin", "assets/inf/tutor-davranis-2.mp3.bin", "assets/inf/tutor-idare-0.mp3.bin", "assets/inf/tutor-idare-1.mp3.bin", "assets/inf/tutor-idare-2.mp3.bin", "assets/inf/tutor-iktisat-0.mp3.bin", "assets/inf/tutor-iktisat-1.mp3.bin", "assets/inf/tutor-iktisat-2.mp3.bin", "assets/inf/tutor-hukuk-temel-0.mp3.bin", "assets/inf/tutor-hukuk-temel-1.mp3.bin", "assets/inf/tutor-hukuk-temel-2.mp3.bin", "assets/inf/tutor-uluslararasi-hukuk-0.mp3.bin", "assets/inf/tutor-uluslararasi-hukuk-1.mp3.bin", "assets/inf/tutor-uluslararasi-hukuk-2.mp3.bin", "assets/inf/tutor-uluslararasi-politika-0.mp3.bin", "assets/inf/tutor-uluslararasi-politika-1.mp3.bin", "assets/inf/tutor-uluslararasi-politika-2.mp3.bin", "assets/inf/tutor-ingilizce-0.mp3.bin", "assets/inf/tutor-ingilizce-1.mp3.bin", "assets/inf/tutor-ingilizce-2.mp3.bin", "assets/inf/history-1-extra.jpg.bin", "assets/inf/history-1.jpg.bin", "assets/inf/history-1-0.wav.bin", "assets/inf/history-1-1.wav.bin", "assets/inf/history-1-2.wav.bin", "assets/inf/history-2.jpg.bin", "assets/inf/history-2-0.wav.bin", "assets/inf/history-2-1.wav.bin", "assets/inf/history-2-2.wav.bin", "assets/inf/history-3.jpg.bin", "assets/inf/history-3-0.wav.bin", "assets/inf/history-3-1.wav.bin", "assets/inf/history-3-2.wav.bin", "assets/inf/history-4.jpg.bin", "assets/inf/history-4-0.wav.bin", "assets/inf/history-4-1.wav.bin", "assets/inf/history-4-2.wav.bin", "assets/inf/history-5.jpg.bin", "assets/inf/history-5-0.wav.bin", "assets/inf/history-5-1.wav.bin", "assets/inf/history-5-2.wav.bin", "assets/inf/history-6.jpg.bin", "assets/inf/history-6-0.wav.bin", "assets/inf/history-6-1.wav.bin", "assets/inf/history-6-2.wav.bin", "assets/inf/history-7.jpg.bin", "assets/inf/history-7-0.wav.bin", "assets/inf/history-7-1.wav.bin", "assets/inf/history-7-2.wav.bin", "assets/inf/history-8.jpg.bin", "assets/inf/history-8-0.wav.bin", "assets/inf/history-8-1.wav.bin", "assets/inf/history-8-2.wav.bin"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const obsolete = (await caches.keys()).filter(k => k.startsWith(prefix) && k !== V);
  await Promise.all(obsolete.map(k => caches.delete(k)));
  const films = (await caches.keys()).filter(k => k.startsWith("aof-films:" + scope + ":") && k !== FILMS);
  await Promise.all(films.map(k => caches.delete(k)));
  const filmCache = await caches.open(FILMS);
  const obsoleteFilms = (await filmCache.keys()).filter(request => !FILM_URLS.has(request.url));
  await Promise.all(obsoleteFilms.map(request => filmCache.delete(request)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(scope) || r.url.startsWith(scope + "misafir/")) return;
  e.respondWith((async () => {
    if (FILM_URLS.has(r.url)) {
      const cache = await caches.open(FILMS);
      const saved = await cache.match(r);
      if (saved) return saved;
      const response = await fetch(r);
      if (response.ok) {
        try { await cache.put(r, response.clone()); } catch {}
      }
      return response;
    }
    const cache = await caches.open(V);
    return (await cache.match(r, { ignoreSearch: true })) || fetch(r);
  })());
});
