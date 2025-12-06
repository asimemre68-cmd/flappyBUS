const CACHE_NAME = 'avell-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './kus1.png',
  './kus2.png',
  './kus3.png',
  './kus4.png',
  './kus5.png',
  './kus6.png',
  './kus7.png',
  './zipla.mp3',
  './puan.mp3',
  './avell.mp3',
  './gay.mp3',
  './coin.mp3',
  './seviye.mp3',
  './muzik.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});