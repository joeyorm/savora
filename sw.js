// Savora service worker: caches the whole app so it opens with no connection.
// Bump CACHE when any file changes so installed copies pick up the new version.
const CACHE = "savora-v3.7.0";
const IMAGES = "savora-recipe-images";
const ASSETS = [
  "./",
  "./index.html",
  "./features.css",
  "./features.js",
  "./calories.js",
  "./sacora.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/savora-happy.png",
  "./icons/savora-moody.png",
  "./icons/chef-happy.png",
  "./icons/chef-moody.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== IMAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const NET_TIMEOUT = 3500; // weak signal: use the saved copy after this long
const MAX_IMAGES = 40;
const slowClients = new Set(); // pages opened from the cache, which keep using cached files

// Network first, but never leave someone staring at a blank screen when a saved copy exists.
// Only successful responses are saved, so an error page can't replace the offline app.
function networkFirst(event, key, onFallback) {
  const network = fetch(event.request).then(async (res) => {
    if (res.ok) {
      const copy = res.clone();
      await caches.open(CACHE).then((c) => c.put(key, copy)).catch(() => {});
    }
    return res;
  });
  event.waitUntil(network.catch(() => {})); // a slow download still updates the cache
  return caches.match(key).then((cached) => {
    if (!cached) return network;
    const fallback = () => { if (onFallback) onFallback(); return cached; };
    return Promise.race([
      network.then((res) => (res.ok ? res : fallback())),
      new Promise((resolve) => setTimeout(resolve, NET_TIMEOUT)).then(() => null)
    ]).then((res) => res || fallback(), fallback);
  });
}

async function recipeImage(req) {
  const cache = await caches.open(IMAGES);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    // Ask with CORS (TheMealDB allows it), because a plain image response hides whether it succeeded.
    const res = await fetch(req.url, { mode: "cors", credentials: "omit" });
    if (res.ok) {
      await cache.put(req, res.clone()).catch(() => {});
      const keys = await cache.keys(); // oldest first
      await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_IMAGES)).map((k) => cache.delete(k)));
    }
    return res;
  } catch (e) {
    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Recipe photos from TheMealDB: keep the ones already seen so they show offline.
  if (url.hostname === "www.themealdb.com" && url.pathname.startsWith("/images/")) {
    event.respondWith(recipeImage(req));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // App code: network first, so a new page never runs against an old script or stylesheet.
  if (/\.(js|css)$/.test(url.pathname)) {
    if (slowClients.has(event.clientId)) {
      event.respondWith(caches.match(req).then((hit) => hit || networkFirst(event, req)));
    } else {
      event.respondWith(networkFirst(event, req));
    }
    return;
  }

  // Pages: try the network first so updates show up, fall back to the cached app offline.
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(event, "./index.html", () => slowClients.add(event.resultingClientId)));
    return;
  }

  // Everything else: cache first, then network.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
