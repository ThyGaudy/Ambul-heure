// Permet d'ouvrir l'appli sans réseau. Change le numéro de version à chaque mise à jour.
const CACHE = "ambulheure-v55";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "logo-128.png", "chouette.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour avoir la dernière version), sinon la copie gardée.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // la vidéo d'ouverture est lue directement par le navigateur (requêtes partielles)
  if (new URL(e.request.url).pathname.endsWith(".mp4")) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => {
        if (r.status === 200 && new URL(e.request.url).origin === location.origin) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
