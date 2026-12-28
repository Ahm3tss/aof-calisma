const scope = self.registration.scope;
const prefix = "aof:" + scope + ":";
const FILMS = "aof-films:" + scope;
const FILM_URLS = new Set(["assets/inf/documentary-davranis-1.bin?v=4c056213916dff4f5cae", "assets/inf/documentary-idare-1.bin?v=b2056f39ef522b4ca81c", "assets/inf/documentary-iktisat-1.bin?v=70d73c270abce9c77b31", "assets/inf/documentary-hukuk-temel-1.bin?v=502330a7449edb0b5f75", "assets/inf/documentary-uluslararasi-hukuk-1.bin?v=43ea5b314ccc6734cf6b", "assets/inf/documentary-uluslararasi-politika-1.bin?v=12512be9274d1d20c47f", "assets/inf/documentary-ingilizce-1.bin?v=ff43cf8ae73f6b86d2a1", "assets/inf/documentary-siyasi-tarih-1.bin?v=4d1fcc8a1c850506582a", "assets/inf/documentary-davranis-2.bin?v=6462577f1c474a901886", "assets/inf/documentary-idare-2.bin?v=9705c408883895b3a908", "assets/inf/documentary-iktisat-2.bin?v=bb589d4766fe347a4477", "assets/inf/documentary-hukuk-temel-2.bin?v=76c05970c236151c241f", "assets/inf/documentary-uluslararasi-hukuk-2.bin?v=0b68ab4598d96692f28e", "assets/inf/documentary-uluslararasi-politika-2.bin?v=fd14a9e1509932a56f37", "assets/inf/documentary-ingilizce-2.bin?v=1a380d3cc16d895168a4", "assets/inf/documentary-siyasi-tarih-2.bin?v=7a0a84dd8ca41c1baf6f", "assets/inf/documentary-davranis-3.bin?v=b2ff04c87506d928e413", "assets/inf/documentary-idare-3.bin?v=05cb6c40ea1584583fa1", "assets/inf/documentary-iktisat-3.bin?v=bb2bd2de4c5f3ad78028", "assets/inf/documentary-hukuk-temel-3.bin?v=3d3730ada18261234c2a", "assets/inf/documentary-uluslararasi-hukuk-3.bin?v=f9276505f0f9dc213726", "assets/inf/documentary-uluslararasi-politika-3.bin?v=331f163d917ee41204af", "assets/inf/documentary-ingilizce-3.bin?v=bf7c2e42a7109430be5c", "assets/inf/documentary-siyasi-tarih-3.bin?v=84ae2f3e2e97465140fe", "assets/inf/documentary-davranis-4.bin?v=0419234078d4d5deef09", "assets/inf/documentary-idare-4.bin?v=ce2d9ffaf06aa0ca1798", "assets/inf/documentary-iktisat-4.bin?v=f7276d401000f7e585d0", "assets/inf/documentary-hukuk-temel-4.bin?v=f897c633c0e981fd9b7d", "assets/inf/documentary-uluslararasi-hukuk-4.bin?v=ddbbc3e1681756dcb79c", "assets/inf/documentary-uluslararasi-politika-4.bin?v=b7cd419a563cc6a486ad", "assets/inf/documentary-ingilizce-4.bin?v=595d235d5ad633d807e4", "assets/inf/documentary-siyasi-tarih-4.bin?v=bd5b12ee8ac945b86df6", "assets/inf/documentary-davranis-5.bin?v=40de989f7f33ba4ac9c1", "assets/inf/documentary-idare-5.bin?v=0e48ed8f2527660e3354", "assets/inf/documentary-iktisat-5.bin?v=bfd83b69dd3b4f5cd10d", "assets/inf/documentary-hukuk-temel-5.bin?v=c544de349c7b354be59b", "assets/inf/documentary-uluslararasi-hukuk-5.bin?v=c474c805b650928ba055", "assets/inf/documentary-uluslararasi-politika-5.bin?v=3d004f31d7ae03f59f3f", "assets/inf/documentary-ingilizce-5.bin?v=848c1f746097bff98c67", "assets/inf/documentary-siyasi-tarih-5.bin?v=fa961b63c82e59f6d751"].map(path => new URL(path, scope).href));
const V = prefix + "aof-3aa9391342", CORE = ["./", "davranis.html", "gunluk.html", "hukuk-temel.html", "idare.html", "iktisat.html", "index.html", "ingilizce.html", "siyasi-tarih.html", "uluslararasi-hukuk.html", "uluslararasi-politika.html", "manifest.json", "icon-192.png", "icon-512.png"];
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
