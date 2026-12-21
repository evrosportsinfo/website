const CACHE_NAME = "evro-static-v1";
const STATIC_ASSETS = [
  "/assets/evro-logo.png",
  "/assets/hero-collection.webp",
  "/assets/product-teamwear.webp",
  "/assets/product-training.webp",
  "/assets/product-outerwear.webp",
  "/assets/product-institutional.webp",
  "/assets/manufacturing-sewing.webp",
  "/assets/manufacturing-quality.webp",
  "/fonts/barlow-condensed-latin-500-normal.woff2",
  "/fonts/barlow-condensed-latin-600-normal.woff2",
  "/fonts/barlow-condensed-latin-700-normal.woff2",
  "/fonts/manrope-latin-400-normal.woff2",
  "/fonts/manrope-latin-500-normal.woff2",
  "/fonts/manrope-latin-600-normal.woff2",
  "/fonts/manrope-latin-700-normal.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("/index.html")));
    return;
  }

  if (request.destination === "image" || request.destination === "font" || request.destination === "script" || request.destination === "style") {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      }),
    );
  }
});
