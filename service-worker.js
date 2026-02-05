// service-worker.js - Caches your site for offline use

const CACHE_NAME = 'travila-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/css/style.css',
  '/src/js/script.js',
  '/src/js/chat.js',
  '/assets/images/logo.png',
  '/assets/images/front.png',
  '/assets/images/hero2.png',
  '/assets/images/hero3.png',
  '/assets/videos/hero.mp4',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});