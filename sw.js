/* Service Worker for offline-first Management Tools */
'use strict';

const CACHE_NAME = 'management-tools-v3';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './assets/favicon.svg',
  './assets/executive-dashboard.webp',
  './assets/dom-utils.js',
  './assets/calc-core.js',
  './assets/app-config.js',
  './assets/profile-wizard.js',
  './assets/profile-wizard.css',
  './assets/approved-modules.js',
  './assets/remaining-modules.js',
  './assets/team-leadership-tests.js',
  './assets/team-leadership-tests.css',
  './assets/second-wave-modules.js',
  './assets/second-wave-modules.css',
  './assets/strategic-templates.js',
  './assets/strategic-templates.css',
  './assets/nav-accordion.js',
  './assets/nav-accordion.css',
  './assets/site-chrome.js',
  './assets/site-chrome.css',
  './assets/responsive-layout.css',
  './assets/reliability-pack.js',
  './assets/reliability-pack.css',
  './assets/design-v2.js',
  './assets/design-v2.css',
  './assets/cloud-sync.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  // Network-first for HTML documents and app-config.js so updates land quickly
  const isNetworkFirst = req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/app-config.js');

  if(isNetworkFirst){
    event.respondWith(
      fetch(req)
        .then(res => {
          if(res && res.ok){
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for static assets
  event.respondWith(
    caches.match(req).then(cached => {
      const fetched = fetch(req).then(res => {
        if(res && res.ok){
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
