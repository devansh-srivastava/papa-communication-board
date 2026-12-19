const CACHE = 'papa-board-v2';
const CORE = ['./', './index.html', './styles.css', './cards.js', './app.js', './manifest.webmanifest', './assets/icons/phosphor.css', './assets/icons/Phosphor-Bold.woff2', ...["./assets/body/back.svg", "./assets/body/burning.svg", "./assets/body/chest.svg", "./assets/body/discomfort.svg", "./assets/body/eyes.svg", "./assets/body/feet.svg", "./assets/body/hands.svg", "./assets/body/head.svg", "./assets/body/itching.svg", "./assets/body/legs.svg", "./assets/body/pain.svg", "./assets/body/stomach.svg", "./assets/body/thigh.svg", "./assets/body/throat.svg", "./assets/tv/aaj-tak-full.png", "./assets/tv/cnbc-awaaz.svg", "./assets/tv/india-tv-new.png", "./assets/tv/news18-india-full.png", "./assets/tv/palki-show.jpg", "./assets/tv/republic-bharat.svg", "./assets/tv/republic-tv.svg", "./assets/tv/times-now-navbharat-new.png", "./assets/tv/tv9-bharatvarsh-full.svg", "./assets/tv/wion-full.svg", "./assets/tv/youtube.png", "./assets/tv/zee-business-full.png", "./assets/places-needs.png", "./assets/body-photos.png", "./assets/extra-needs.png", "./assets/app-icon-192.png", "./assets/app-icon-512.png"]];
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
