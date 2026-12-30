/* Service worker de del sitio: la página abre aunque no haya internet.
 * - Archivos de la página: primero internet (para que los cambios lleguen siempre), y si falla, la copia guardada.
 * - Fuentes, íconos e imágenes: se guardan la primera vez y salen de la copia después.
 * - Los datos (Supabase) nunca pasan por aquí: no se guardan en esta caché. */
const V = "sitio-20261230a";
const SHELL = ["./", "index.html", "style.css?v=20261230a", "app.js?v=20261230a", "manifest.webmanifest",
  "favicon-32.png", "icon-192.png", "apple-touch-icon.png"];
const CDN = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|upload\.wikimedia\.org|developer-assets\.spotifycdn\.com|i\.scdn\.co)$/;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(V).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))).then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return; // datos: siempre directo

  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok) caches.open(V).then((c) => c.put(req, r.clone()));
          return r;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: false }).then((m) => m || caches.match(req, { ignoreSearch: true })).then((m) => m || (req.mode === "navigate" ? caches.match("index.html") : Response.error())),
        ),
    );
    return;
  }
  if (CDN.test(url.hostname)) {
    e.respondWith(
      caches.match(req).then((m) => {
        const red = fetch(req).then((r) => {
          if (r.ok || r.type === "opaque") caches.open(V).then((c) => c.put(req, r.clone()));
          return r;
        });
        return m || red;
      }),
    );
  }
});
