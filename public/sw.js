/* Service worker de Serrure STD : rend l'application installable et l'ouvre même hors connexion.
   Stratégie « réseau d'abord » : en ligne, toujours la dernière version publiée ;
   hors ligne, la dernière copie gardée.
   Les fichiers JS / CSS compilés par Vite ont un nom qui change à chaque version : à l'installation,
   on les retrouve en lisant index.html pour les garder dès la première visite. */
const CACHE = 'serrure-std-v1';
const FICHIERS = [
  './', 'index.html', 'manifest.webmanifest',
  'logo-forster.svg', 'logo-forster-blanc.svg',
  'fonts/Faktum-Regular.woff', 'fonts/Faktum-Medium.woff', 'fonts/Faktum-SemiBold.woff',
  'icones/icone.svg', 'icones/icone-192.png', 'icones/icone-512.png',
  'icones/icone-masquable-512.png', 'icones/apple-touch-icon.png'
];

async function fichiersCompiles() {
  try {
    const html = await (await fetch('index.html', { cache: 'no-store' })).text();
    return [...html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map((m) => m[1]);
  } catch {
    return [];
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      await c.addAll(FICHIERS);
      await Promise.all((await fichiersCompiles()).map((u) => c.add(u).catch(() => {})));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // Uniquement les fichiers de l'application
  if (
    req.method !== 'GET' ||
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(new URL(self.registration.scope).pathname)
  )
    return;
  const cle = url.origin + url.pathname;
  e.respondWith(
    fetch(req)
      .then((rep) => {
        if (rep.ok) {
          const copie = rep.clone();
          caches.open(CACHE).then((c) => c.put(cle, copie));
        }
        return rep;
      })
      .catch(() =>
        caches.match(cle).then(
          (r) =>
            r ||
            (req.mode === 'navigate'
              ? caches.match(new URL('./', self.registration.scope).href)
              : undefined) ||
            new Response('Hors connexion', { status: 503 })
        )
      )
  );
});
