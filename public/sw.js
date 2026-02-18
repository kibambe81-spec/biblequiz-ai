const CACHE_NAME = 'bible-quiz-v3';
const ASSETS = [
  './',
  './index.html',
  './src/index.tsx',
  './src/App.tsx',
  './src/types.ts',
  './src/constants.tsx',
  './public/manifest.json',
  './src/data/offlineQuestions.ts',
  './src/data/bibleData.ts',
  './src/components/OfflineBible.tsx',
  './src/components/QuizCard.tsx',
  './src/components/ResultScreen.tsx',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&display=swap'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
