const VARASTO = 'laakelasku';
const TIEDOSTOT = ['./', 'index.html', 'tehtavat.js', 'monitori.js', 'laite.js', 'tarrat.js', 'manifest.webmanifest', 'kuvake.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VARASTO).then(v =>
    Promise.all(TIEDOSTOT.map(t => v.add(new Request(t, { cache: 'no-cache' })).catch(() => {})))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const oma = new URL(e.request.url).origin === self.location.origin;
  if (e.request.method !== 'GET' || !oma) return;
  const verkosta = fetch(e.request.url, { cache: 'no-cache' }).then(async vastaus => {
    if (vastaus.ok) await (await caches.open(VARASTO)).put(e.request.url, vastaus.clone());
    return vastaus;
  });
  const tallennettu = () => caches.match(e.request, { ignoreSearch: true });
  const hidas = new Promise(ok => setTimeout(ok, 3000)).then(tallennettu).then(v => v || verkosta);
  e.waitUntil(verkosta.catch(() => {}));
  e.respondWith(Promise.race([verkosta, hidas]).catch(async () => (await tallennettu()) || Response.error()));
});
