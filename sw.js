/* Kanakku Pillai: keeps the app and its libraries on the device, so it opens without internet.
   The app page is fetched fresh when online, so users get new versions; the saved copy is used when offline. */
const CACHE = 'kanakku-pillai-v11';
const APP = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const LIBS = [
  'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css',
  'https://cdn.jsdelivr.net/npm/dexie@3.2.4/dist/dexie.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdn.jsdelivr.net/npm/@zxing/library@0.23.0/umd/index.min.js'
];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(APP);
  await Promise.all(LIBS.map(u => c.add(new Request(u, { mode: 'cors' })).catch(() => {})));
  self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kanakku-pillai-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin && u.href.startsWith(self.registration.scope);
  const lib = u.host === 'cdn.jsdelivr.net' || u.host === 'cdnjs.cloudflare.com';
  if (!own && !lib) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const save = async () => { const x = await fetch(r); if (x.ok) c.put(r, x.clone()); return x; };
    if (lib) return (await c.match(r.url)) || save();
    try { return await save(); }
    catch (err) { const hit = await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && await c.match('index.html')); if (hit) return hit; throw err; }
  })());
});
