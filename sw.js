// Hero Academy service worker: makes the app installable and lets it open without internet.
// Online first: when there is internet, every file is fetched fresh (so updates arrive at once);
// the saved copy is used only when the network fails. Supabase (logins, progress) is never cached.
"use strict";
const CACHE = "hero-academy-v2"; // v2: question banks are no longer public files (old full copies are deleted)
const FONTS = "hero-academy-fonts";
const SHELL = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "cbse/g4/science.json", "cbse/g4/maths.json", "cbse/g4/english.json", "cbse/g4/hindi.json", "cbse/g4/tamil.json",
  "cambridge/g3/science.json", "cambridge/g3/maths.json", "cambridge/g3/english.json", "cambridge/g3/gp.json", "cambridge/g3/tamil.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts: use the saved copy, refresh it in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== self.location.origin) return; // Supabase and anything else: straight to the network
  if (url.pathname.endsWith("/admin.html")) return; // the owner's dashboard is never saved on the device

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      // "no-cache" asks the server if the file changed, so phones don't keep an old version.
      const r = await fetch(req, { cache: "no-cache" });
      if (r.ok) c.put(req.mode === "navigate" ? "index.html" : req, r.clone());
      return r;
    } catch (err) {
      const hit = req.mode === "navigate" ? await c.match("index.html") : await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
