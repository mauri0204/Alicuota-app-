/* Alícuota · service worker: funciona sin internet tras la primera visita. */
const CACHE = "alicuota-1.1.0";
const ARCHIVOS = [
  "./", "index.html", "manifest.webmanifest",
  "js/datos.js", "js/datos_en.js", "js/motor.js", "js/pdf.js", "js/app.js",
  "img/logo.jpg", "img/logo.png",
  "icons/icon-32.png", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "fuentes_verificacion.json"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(resp => {
    /* guarda en caché las pantallas de arranque y demás archivos propios que se pidan después */
    if (resp.ok && new URL(e.request.url).origin === self.location.origin) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return resp;
  }).catch(() => caches.match("index.html"))));
});
/* Al tocar la notificación del temporizador, vuelve a la app. */
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ("focus" in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow("./");
  }));
});
