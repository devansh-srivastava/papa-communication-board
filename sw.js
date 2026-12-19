const CACHE = 'papa-board-v4';
const CORE = [
  "./",
  "./index.html",
  "./styles.css?v=4",
  "./cards.js?v=4",
  "./app.js?v=4",
  "./manifest.webmanifest",
  "./assets/icons/phosphor.css",
  "./assets/icons/Phosphor-Bold.woff2",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",
  "./assets/people-roles.png",
  "./assets/needs-actions.png",
  "./assets/tv/aajtak.jpg",
  "./assets/tv/indiatv.jpg",
  "./assets/tv/republicbharat.jpg",
  "./assets/tv/republicworld.jpg",
  "./assets/tv/cnbcawaaz.jpg",
  "./assets/tv/zeebusiness.jpg",
  "./assets/tv/news18india.jpg",
  "./assets/tv/timesnownavbharat.jpg",
  "./assets/tv/tv9bharatvarsh.jpg",
  "./assets/tv/wion.jpg",
  "./assets/tv/palki-latest.jpg",
  "./assets/tv/youtube.jpg",
  "./assets/body-photos.png",
  "./assets/body/head.svg",
  "./assets/body/eyes.svg",
  "./assets/body/throat.svg",
  "./assets/body/chest.svg",
  "./assets/body/stomach.svg",
  "./assets/body/back.svg",
  "./assets/body/hands.svg",
  "./assets/body/legs.svg",
  "./assets/body/thigh.svg",
  "./assets/body/feet.svg",
  "./assets/body/pain.svg",
  "./assets/body/itching.svg",
  "./assets/body/discomfort.svg",
  "./assets/body/burning.svg",
  "./assets/places-needs.png",
  "./assets/extra-needs.png"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('papa-board-') && key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match(event.request).then(response => response || (event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
