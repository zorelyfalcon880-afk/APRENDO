/* =====================================================================
   APRENDO · sw.js (service worker)
   Guarda la aplicación en el celular para usarla SIN INTERNET.
   Si agregas o cambias archivos, sube el número de VERSION para que
   los celulares descarguen la versión nueva.
   ===================================================================== */
const VERSION = "aprendo-v3.1.0";
const ARCHIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "iconos/icono.svg",
  "iconos/icono-192.png",
  "iconos/icono-512.png",
  "iconos/icono-maskable-512.png",
  "css/style.css",
  "js/app.js",
  "js/catalogo.js",
  "js/datos/adolescentes.js",
  "js/datos/adultos.js",
  "js/datos/comunidad.js",
  "js/datos/descubro.js",
  "js/datos/dinero.js",
  "js/datos/juegos.js",
  "js/datos/interactivos.js",
  "js/datos/lectura.js",
  "js/datos/numeros.js",
  "js/datos/ropa.js",
  "js/datos/vida.js",
  "js/imagenes.js",
  "js/motor.js",
  "js/tipos/dinero.js",
  "js/tipos/juegos.js",
  "js/tipos/interactivos.js",
  "js/tipos/lectura.js",
  "js/tipos/tiempo.js",
  "js/tipos/vida.js",
  "js/util.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== "aprendo-imagenes").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Fotos de la carpeta imagenes/: se guardan la primera vez que se ven.
  if (req.url.includes("/imagenes/")) {
    e.respondWith(caches.open("aprendo-imagenes").then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  // Resto: primero lo guardado; si no está, la red.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then((res) => {
    if (res.ok) { const copia = res.clone(); caches.open(VERSION).then((c) => c.put(req, copia)); }
    return res;
  }).catch(() => caches.match("index.html"))));
});
