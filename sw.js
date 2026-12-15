const CACHE_NAME = 'hicham-jeux-v7';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icon.svg',
  './images/arrows-blast.jpg',
  './images/neon-tetris.jpg',
  './images/block-drop.jpg',
  './images/rami-72.jpg',
  './images/mind-lock-pro.jpg',
  './images/subway-rush.jpg',
  './images/hika-poker.jpg',
  './images/ronda-uno.jpg',
  './images/sweet-match.jpg',
  './images/classic-chess.jpg',
  './images/solis-52.jpg',
  './images/sudoku-online.jpg',
  './images/atlas-quiz.jpg',
  './images/asphalt-royal.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
