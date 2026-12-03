/* =====================================================================
   APRENDO · util.js
   Utilidades generales: DOM, azar, dinero, almacenamiento, voz,
   sonidos suaves y arrastrar/soltar accesible (dedo, ratón y teclado).
   ===================================================================== */
(function () {
  "use strict";
  const A = (window.A = window.A || {});

  /* ---------- DOM ---------- */
  A.$ = (s, r = document) => r.querySelector(s);
  A.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /** Crea un elemento: A.el("button", {class:"x", onclick:fn}, "texto", otroNodo) */
  A.el = function (tag, props, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k === "text") e.textContent = v;
      else if (k === "style" && typeof v === "object") Object.assign(e.style, v);
      else if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    hijos.flat(Infinity).forEach((h) => {
      if (h == null || h === false) return;
      e.append(h instanceof Node ? h : document.createTextNode(String(h)));
    });
    return e;
  };
  A.btn = (contenido, onclick, cls = "btn", extra = {}) =>
    A.el("button", Object.assign({ type: "button", class: cls, onclick }, extra), contenido);

  /* ---------- Azar ---------- */
  A.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  A.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  A.shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  A.sample = (arr, n) => A.shuffle(arr).slice(0, n);
  A.rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* ---------- Texto ---------- */
  A.norm = (s) =>
    String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  A.cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

  /* ---------- Dinero (siempre en céntimos para evitar errores de decimales) ---------- */
  A.soles = (c) => {
    const s = Math.floor(c / 100), r = c % 100;
    return "S/ " + (r ? s + "." + String(r).padStart(2, "0") : s);
  };
  A.solesVoz = (c) => {
    const s = Math.floor(c / 100), r = c % 100;
    const ps = s === 1 ? "1 sol" : s + " soles";
    if (!r) return ps;
    if (!s) return r + " céntimos";
    return ps + " con " + r + " céntimos";
  };
  A.DENOM = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];
  /** Descompone un monto en la menor cantidad de monedas/billetes */
  A.descomponer = (c, permitidas = A.DENOM) => {
    const out = [];
    for (const d of permitidas) while (c >= d) { out.push(d); c -= d; }
    return out;
  };

  /* ---------- Almacenamiento local ---------- */
  const CLAVE = "aprendo_v3";
  A.AJUSTES_BASE = {
    tam: 0,            // 0 normal, 1 grande, 2 extra grande
    contraste: false,
    voz: true,         // leer en voz alta
    vozNombre: "",     // voz elegida
    velocidad: "normal", // "lenta" | "normal"
    autoLeer: true,    // leer la pregunta al aparecer
    anim: true,
    sonidos: true,
    sol: true,         // mostrar a Sol
    opciones: 0,       // 0 automático, 2 o 3
    nivelFijo: 0       // 0 automático, 1, 2, 3
  };
  function base() { return { version: 3, actual: null, pin: null, perfiles: {} }; }
  function cargar() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE) || "null");
      if (d && d.version === 3) return d;
    } catch (e) { /* almacenamiento no disponible */ }
    return base();
  }
  A.datos = cargar();
  A.guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(A.datos)); } catch (e) {} };
  A.perfil = () => A.datos.perfiles[A.datos.actual] || null;
  A.ajustes = () => {
    const p = A.perfil();
    if (!p) return (A._ajustesInvitado = A._ajustesInvitado || Object.assign({}, A.AJUSTES_BASE));
    p.ajustes = Object.assign({}, A.AJUSTES_BASE, p.ajustes);
    return p.ajustes;
  };
  A.nuevoPerfil = (nombre, avatar) => {
    const id = "p" + Date.now().toString(36);
    A.datos.perfiles[id] = {
      id, nombre: String(nombre || "").slice(0, 24), avatar: avatar || "🌻", grupo: null,
      ajustes: Object.assign({}, A._ajustesInvitado || A.AJUSTES_BASE),
      progreso: {}, stickers: [], ultimo: null, contacto: {}, creado: Date.now()
    };
    A.datos.actual = id;
    A.guardar();
    return A.datos.perfiles[id];
  };

  /* ---------- Voz (síntesis del navegador) ---------- */
  const voz = (A.voz = { lista: [], ok: "speechSynthesis" in window });
  voz.cargar = function () {
    if (!voz.ok) return;
    const todas = speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang));
    const peso = (v) => {
      const l = v.lang.replace("_", "-").toLowerCase();
      if (l === "es-pe") return 0;
      if (l === "es-419") return 1;
      if (/es-(us|mx|co|cl|ar|ec|bo|ve)/.test(l)) return 2;
      if (l === "es-es") return 4;
      return 3;
    };
    voz.lista = todas.sort((a, b) => peso(a) - peso(b) || (b.localService - a.localService));
  };
  voz.elegida = function () {
    const n = A.ajustes().vozNombre;
    return voz.lista.find((v) => v.name === n) || voz.lista[0] || null;
  };
  /** Limpia el texto para que suene natural (quita emojis y lee "S/ 2.50" como dinero). */
  voz.limpiar = (t) =>
    String(t)
      .replace(/S\/\s?(\d+)(?:\.(\d{1,2}))?/g, (m, s, c) => A.solesVoz(Number(s) * 100 + Number((c || "0").padEnd(2, "0"))))
      .replace(/(\d{1,2}):(\d{2})/g, (m, h, mi) => (mi === "00" ? `${Number(h)} en punto` : `${Number(h)} y ${Number(mi)}`))
      .replace(/[\p{Extended_Pictographic}️‍]/gu, "")
      .replace(/[_*#<>]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  voz.hablar = function (texto, opciones = {}) {
    if (!voz.ok || !texto) return;
    if (!A.ajustes().voz && !opciones.forzar) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(voz.limpiar(texto));
      const v = voz.elegida();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "es-PE";
      u.rate = A.ajustes().velocidad === "lenta" ? 0.72 : 0.95;
      u.pitch = 1.05;
      // Sol mueve la boca mientras se escucha la voz
      u.onstart = () => document.body.classList.add("voz-on");
      u.onend = u.onerror = () => document.body.classList.remove("voz-on");
      speechSynthesis.speak(u);
    } catch (e) {}
  };
  voz.parar = () => { document.body.classList.remove("voz-on"); if (voz.ok) try { speechSynthesis.cancel(); } catch (e) {} };
  if (voz.ok) {
    voz.cargar();
    speechSynthesis.onvoiceschanged = voz.cargar;
  }

  /* ---------- Sonidos suaves (sin archivos) ---------- */
  const sfx = (A.sfx = { ctx: null });
  sfx.tono = function (freq, dur = 0.12, cuando = 0, vol = 0.05, forma = "sine") {
    if (!A.ajustes().sonidos) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      if (!sfx.ctx) sfx.ctx = new C();
      if (sfx.ctx.state === "suspended") sfx.ctx.resume();
      const c = sfx.ctx, t = c.currentTime + cuando;
      const o = c.createOscillator(), g = c.createGain();
      o.type = forma; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) {}
  };
  sfx.bien = () => { sfx.tono(523, 0.14); sfx.tono(659, 0.14, 0.12); sfx.tono(784, 0.22, 0.24); };
  sfx.animo = () => { sfx.tono(440, 0.16, 0, 0.035); sfx.tono(494, 0.2, 0.15, 0.035); };
  sfx.toque = () => sfx.tono(660, 0.06, 0, 0.03);
  sfx.premio = () => [523, 659, 784, 1047].forEach((f, i) => sfx.tono(f, 0.18, i * 0.11));

  /* ---------- Arrastrar y soltar accesible ----------
     Funciona de tres maneras:
       1) arrastrar con el dedo o el ratón,
       2) tocar el objeto y luego tocar el lugar,
       3) con teclado: Enter en el objeto y Enter en el lugar.
     Si se pasa onTap, un toque simple llama a onTap(objeto) directamente. */
  A.dnd = function (root, cfg) {
    const SEL_I = cfg.item || "[data-item]", SEL_Z = cfg.zone || "[data-zone]";
    let elegido = null, arrastre = null;
    const limpiar = () => {
      if (elegido) { elegido.classList.remove("elegido"); elegido.setAttribute("aria-pressed", "false"); }
      elegido = null;
      root.classList.remove("hay-elegido");
    };
    root.addEventListener("click", (e) => {
      if (arrastre && arrastre.movido) return;
      const it = e.target.closest(SEL_I), zn = e.target.closest(SEL_Z);
      if (it && root.contains(it) && !it.disabled) {
        A.sfx.toque();
        if (cfg.onTap) return cfg.onTap(it);
        if (elegido === it) return limpiar();
        limpiar();
        elegido = it; it.classList.add("elegido"); it.setAttribute("aria-pressed", "true");
        root.classList.add("hay-elegido");
        if (cfg.onSelect) cfg.onSelect(it);
        return;
      }
      if (zn && root.contains(zn) && elegido) {
        const it2 = elegido; limpiar(); cfg.onDrop(it2, zn);
      }
    });
    root.addEventListener("keydown", (e) => {
      const zn = e.target.closest(SEL_Z);
      if (zn && zn.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); zn.click(); }
    });
    root.addEventListener("pointerdown", (e) => {
      const it = e.target.closest(SEL_I);
      if (!it || !root.contains(it) || it.disabled || e.button > 0) return;
      arrastre = { it, x: e.clientX, y: e.clientY, movido: false, fantasma: null, id: e.pointerId };
      try { it.setPointerCapture(e.pointerId); } catch (er) {}
    });
    root.addEventListener("pointermove", (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y;
      if (!arrastre.movido && Math.hypot(dx, dy) < 10) return;
      if (!arrastre.movido) {
        arrastre.movido = true;
        const r = arrastre.it.getBoundingClientRect();
        const f = arrastre.it.cloneNode(true);
        f.classList.add("fantasma");
        Object.assign(f.style, { width: r.width + "px", height: r.height + "px", left: r.left + "px", top: r.top + "px" });
        arrastre.ox = arrastre.x - r.left; arrastre.oy = arrastre.y - r.top;
        document.body.appendChild(f);
        arrastre.fantasma = f;
        arrastre.it.classList.add("arrastrando");
      }
      e.preventDefault();
      arrastre.fantasma.style.left = e.clientX - arrastre.ox + "px";
      arrastre.fantasma.style.top = e.clientY - arrastre.oy + "px";
      A.$$(SEL_Z, root).forEach((z) => z.classList.remove("sobre"));
      const bajo = document.elementFromPoint(e.clientX, e.clientY);
      const z = bajo && bajo.closest(SEL_Z);
      if (z && root.contains(z)) z.classList.add("sobre");
    }, { passive: false });
    const fin = (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const a = arrastre;
      if (a.movido) {
        a.fantasma.remove();
        a.it.classList.remove("arrastrando");
        A.$$(SEL_Z, root).forEach((z) => z.classList.remove("sobre"));
        const bajo = document.elementFromPoint(e.clientX, e.clientY);
        const z = bajo && bajo.closest(SEL_Z);
        limpiar();
        if (z && root.contains(z)) cfg.onDrop(a.it, z);
        setTimeout(() => { arrastre = null; }, 30);
      } else arrastre = null;
    };
    root.addEventListener("pointerup", fin);
    root.addEventListener("pointercancel", fin);
    return { limpiar };
  };
})();
