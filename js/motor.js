/* =====================================================================
   APRENDO · motor.js
   Motor de ejercicios que nunca se acaba:
   - bancos de ejercicios por nivel (fácil, medio, difícil)
   - mazo mezclado sin repetir hasta agotar el banco
   - sube de nivel tras 3 aciertos seguidos y baja tras 3 errores
   - pista, repetir pregunta, "Otra vez" y "Siguiente" siempre visibles
   - progreso real: solo cuenta un ejercicio terminado
   Tipos básicos incluidos aquí: elegir, ordenar, clasificar, unir, explorar.
   Otros tipos se registran en js/tipos/*.js con A.TIPOS.nombre = fn.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  A.BANCOS = {};
  A.TIPOS = {};
  const M = (A.Motor = {});

  /* ---------- Ayudantes para escribir bancos ---------- */
  /** Reparte una lista en niveles. Cada ejercicio puede tener nv: 1, 2, 3 o [1,2]. Sin nv va a todos. */
  A.porNivel = function (lista) {
    const b = { 1: [], 2: [], 3: [] };
    lista.forEach((e) => [].concat(e.nv || [1, 2, 3]).forEach((n) => b[n].push(e)));
    return b;
  };
  /** Genera n ejercicios distintos llamando a fn(i). Cada ejercicio debería traer "clave" única. */
  A.gen = function (n, fn) {
    const out = [], vistos = new Set();
    for (let i = 0; out.length < n && i < n * 40; i++) {
      const e = fn(out.length);
      if (!e) continue;
      const k = e.clave || (e.q + "|" + JSON.stringify(e.ops ? e.ops.map((o) => o.t) : ""));
      if (vistos.has(k)) continue;
      vistos.add(k);
      out.push(e);
    }
    return out;
  };
  /** Ejercicio de elegir: E("pregunta", ["Correcta","img"], [["Mal 1","img"],["Mal 2","img"]], {pista, explica, img, nv}) */
  A.E = function (q, ok, malos, extra) {
    const op = (x, bien) => (Array.isArray(x) ? { t: x[0], img: x[1], ok: bien } : Object.assign({ ok: bien }, typeof x === "string" ? { t: x } : x));
    return Object.assign({ tipo: "elegir", q, ops: [op(ok, true), ...malos.map((m) => op(m, false))] }, extra || {});
  };
  /** Ejercicio de ordenar pasos: O("pregunta", [["paso","img"], ...], extra) */
  A.O = (q, pasos, extra) => Object.assign({ tipo: "ordenar", q, pasos: pasos.map(([t, img]) => ({ t, img })) }, extra || {});

  /* ---------- Mensajes amables ---------- */
  const BIEN = {
    ninos: ["¡Muy bien!", "¡Excelente!", "¡Lo lograste!", "¡Genial!", "¡Súper bien!"],
    adol: ["¡Muy bien!", "¡Bien hecho!", "¡Excelente!", "¡Correcto!", "¡Lo lograste!"],
    adultos: ["Muy bien.", "Correcto, bien hecho.", "Excelente trabajo.", "Lo hiciste bien.", "Muy bien resuelto."]
  };
  const CASI = ["Casi. Inténtalo otra vez.", "Buen intento. Prueba otra vez.", "Mira con calma y prueba otra opción.", "Vamos de nuevo. Tú puedes.", "Casi lo logras. Intenta otra vez."];
  M.bien = () => A.pick(BIEN[A.grupo] || BIEN.ninos);
  M.casi = () => A.pick(CASI);

  /* ---------- Progreso, niveles y stickers ---------- */
  A.STICKERS = ["🌻", "⭐", "🦙", "🌈", "🚀", "🐢", "🎈", "🏆", "🍉", "🦋", "🌙", "🎵", "🐝", "🍀", "🚌", "🧩", "🐶", "🌵", "🎨", "⚽", "🐠", "🍓", "🌞", "🦜", "🏔️", "🎁", "🐱", "🌺", "🛺", "💎"];
  const P = (A.Progreso = {});
  const tmp = {};
  P.de = function (id) {
    const p = A.perfil();
    const store = p ? p.progreso : tmp;
    if (!store[id]) store[id] = { hechos: 0, nivel: 1, racha: 0, err: 0, ultima: 0 };
    return store[id];
  };
  P.nivel = (id) => A.ajustes().nivelFijo || P.de(id).nivel;
  P.total = () => { const p = A.perfil(); return p ? Object.values(p.progreso).reduce((s, x) => s + (x.hechos || 0), 0) : 0; };
  /** Registra un ejercicio terminado. limpio = sin errores ni pistas. */
  P.acierto = function (id, limpio) {
    const r = P.de(id), res = { subio: false, sticker: null };
    r.hechos++; r.ultima = Date.now(); r.err = 0;
    r.racha = limpio ? r.racha + 1 : 0;
    if (!A.ajustes().nivelFijo && r.racha >= 3 && r.nivel < 3) { r.nivel++; r.racha = 0; res.subio = true; }
    const p = A.perfil();
    if (p) {
      const total = P.total();
      if (total % 5 === 0) {
        const libres = A.STICKERS.filter((s) => !p.stickers.includes(s));
        if (libres.length) { res.sticker = libres[0]; p.stickers.push(res.sticker); }
      }
      A.guardar();
    }
    return res;
  };
  P.fallo = function (id) {
    const r = P.de(id), res = { bajo: false };
    r.racha = 0; r.err++;
    if (!A.ajustes().nivelFijo && r.err >= 3 && r.nivel > 1) { r.nivel--; r.err = 0; res.bajo = true; }
    A.guardar();
    return res;
  };

  /* ---------- Bancos y mazos ---------- */
  const cacheB = {}, mazos = {}, ultimo = {};
  M.banco = function (nombre, grupo) {
    const k = nombre + "|" + grupo;
    if (!cacheB[k]) {
      const def = A.BANCOS[nombre];
      if (!def) throw new Error("No existe el banco " + nombre);
      let b = typeof def === "function" ? def(grupo) : def;
      if (Array.isArray(b)) b = A.porNivel(b);
      cacheB[k] = b;
    }
    return cacheB[k];
  };
  M.tamano = (nombre, grupo) => { const b = M.banco(nombre, grupo); return new Set([...b[1], ...b[2], ...b[3]]).size; };
  M.siguiente = function (act, nivel) {
    const g = A.grupo, kb = act.banco + "|" + g;
    let b = M.banco(act.banco, g);
    let lv = nivel;
    while (lv > 1 && !b[lv].length) lv--;
    if (!b[lv].length) lv = [1, 2, 3].find((l) => b[l].length);
    const km = act.id + "|" + g + "|" + lv;
    if (!mazos[km] || !mazos[km].length) {
      if (mazos[km]) { delete cacheB[kb]; b = M.banco(act.banco, g); } // regenerar variedad
      mazos[km] = A.shuffle(b[lv].map((_, i) => i));
      if (mazos[km].length > 1 && mazos[km][mazos[km].length - 1] === ultimo[km]) mazos[km].unshift(mazos[km].pop());
    }
    const i = mazos[km].pop();
    ultimo[km] = i;
    const e = b[lv][i];
    return Object.assign({}, typeof e === "function" ? e() : e);
  };

  /* ---------- Pantalla de actividad ---------- */
  let sesion = null;
  M.cerrar = function () {
    if (sesion && sesion.limpieza) sesion.limpieza.forEach((f) => { try { f(); } catch (e) {} });
    sesion = null;
    A.voz.parar();
  };

  M.abrir = function (act, cont) {
    M.cerrar();
    const s = (sesion = { act, limpieza: [] });
    const nivelTxt = ["", "Fácil", "Medio", "Difícil"];
    const insignia = el("span", { class: "nivel", "aria-live": "polite" });
    const pintarNivel = () => {
      const n = P.nivel(act.id);
      insignia.textContent = "★".repeat(n) + "☆".repeat(3 - n) + " " + nivelTxt[n];
      insignia.setAttribute("aria-label", "Nivel " + nivelTxt[n]);
    };
    const preg = el("div", { class: "ej-pregunta" });
    const cuerpo = el("div", { class: "ej-cuerpo" });
    const fb = el("div", { class: "ej-fb", role: "status", "aria-live": "polite" });
    const bPista = btn([el("span", { "aria-hidden": "true" }, "💡"), el("span", {}, " Pista")], () => s.ctx && s.ctx._pista(), "btn ctl pista");
    const bOir = btn([el("span", { "aria-hidden": "true" }, "🔊"), el("span", { class: "lg" }, " Escuchar"), el("span", { class: "ct", "aria-hidden": "true" }, " Oír")], () => s.ex && A.voz.hablar(s.ex.voz || s.ex.q, { forzar: true }), "btn ctl");
    const bOtra = btn([el("span", { "aria-hidden": "true" }, "↺"), el("span", {}, " Otra vez")], () => mostrar(true), "btn ctl");
    const bSig = btn([el("span", { "aria-hidden": "true" }, "➜"), el("span", {}, " Siguiente")], () => mostrar(false), "btn ctl sig");
    pintarNivel();
    M.fbActual = fb;
    cont.replaceChildren(
      el("div", { class: "act-cab" }, el("h1", { class: "act-titulo", tabindex: "-1" }, A.titulo(act)), insignia),
      el("section", { class: "ej", "aria-label": "Ejercicio" }, preg, cuerpo, fb),
      el("div", { class: "controles", role: "group", "aria-label": "Controles del ejercicio" }, bPista, bOir, bOtra, bSig)
    );

    function mostrar(mismo) {
      if (s.limpieza.length) { s.limpieza.forEach((f) => { try { f(); } catch (e) {} }); s.limpieza = []; }
      const nivel = P.nivel(act.id);
      if (!mismo || !s.ex) s.ex = M.siguiente(act, nivel);
      const ex = s.ex;
      s.resuelto = false; s.limpio = true; s.pistas = 0; s.errores = 0;
      fb.textContent = ""; fb.className = "ej-fb";
      bSig.classList.remove("late");
      cuerpo.replaceChildren(); cuerpo.className = "ej-cuerpo t-" + ex.tipo;
      cuerpo.parentElement.dataset.tipo = ex.tipo;
      // Pregunta con imagen y botón para escuchar
      preg.replaceChildren();
      if (ex.q) {
        const fila = el("div", { class: "preg-fila" });
        if (ex.img) fila.append(A.img(ex.img, { cls: "preg-img" }));
        if (ex.vis) fila.append(el("div", { class: "preg-vis" }, ex.vis()));
        fila.append(el("p", { class: "preg-texto" }, ex.q),
          btn(el("span", { "aria-hidden": "true" }, "🔊"), () => A.voz.hablar(ex.voz || ex.q, { forzar: true }), "btn-oir", { "aria-label": "Escuchar la pregunta" }));
        preg.append(fila);
      }
      const ctx = (s.ctx = {
        ex, cuerpo, nivel, grupo: A.grupo, act,
        n: ex.n || A.ajustes().opciones || (nivel === 1 ? 2 : 3),
        get resuelto() { return s.resuelto; },
        alSalir: (f) => s.limpieza.push(f),
        decir: (t, anim) => A.Sol.decir(t, anim),
        // Avance parcial: solo sonido suave y texto, Sol no habla
        parcial(t) { fb.className = "ej-fb parcial"; fb.textContent = t; A.sfx.toque(); A.Sol.mover("jump"); },
        noLimpio() { s.limpio = false; },
        correcto(extra) {
          if (s.resuelto) return;
          s.resuelto = true;
          const r = P.acierto(act.id, s.limpio);
          const elogio = M.bien();
          const msg = elogio + (A.grupo === "ninos" ? "" : extra ? " " + extra : ex.explica ? " " + ex.explica : "");
          fb.className = "ej-fb bien"; fb.textContent = "✓ " + msg;
          A.sfx.bien();
          A.Sol.burbuja(msg, "cheer");
          A.voz.hablar(elogio); // Sol dice solo el elogio corto
          A.Sol.celebrar();
          bSig.classList.add("late");
          if (r.subio) setTimeout(() => { pintarNivel(); A.Sol.burbuja("¡Subes de nivel! Ahora: " + nivelTxt[P.nivel(act.id)] + ".", "dance"); }, 1600);
          if (r.sticker) setTimeout(() => A.App.nuevoSticker(r.sticker), 2200);
          A.App && A.App.alProgresar && A.App.alProgresar();
        },
        intento(t) {
          if (s.resuelto) return;
          s.limpio = false;
          const r = P.fallo(act.id);
          s.errores = (s.errores || 0) + 1;
          const msg = t ? t + " " + M.casi() : M.casi();
          fb.className = "ej-fb casi"; fb.textContent = msg;
          A.sfx.animo();
          // Sol solo habla si la persona se equivoca 2 veces seguidas en el mismo ejercicio
          if (s.errores === 2) A.Sol.decir(t || M.casi(), "animo");
          else A.Sol.burbuja(msg, "animo");
          if (r.bajo) setTimeout(() => A.Sol.burbuja("Vamos a practicar con ejercicios más sencillos.", "wave"), 1800);
        },
        pistaFn: null,
        _pista() {
          s.pistas++; s.limpio = false;
          if (ctx.pistaFn) return ctx.pistaFn(s.pistas);
          if (s.pistas === 1 || !A.$("[data-ok]", cuerpo)) {
            A.Sol.decir(ex.pista || "Escucha otra vez con calma: " + ex.q, "point");
          } else {
            A.$$("[data-ok]", cuerpo).forEach((e) => { e.classList.add("brilla"); setTimeout(() => e.classList.remove("brilla"), 3500); });
            A.Sol.decir("Mira lo que brilla.", "point");
          }
        }
      });
      const render = A.TIPOS[ex.tipo];
      if (!render) { cuerpo.textContent = "Tipo de ejercicio desconocido: " + ex.tipo; return; }
      render(ex, ctx);
      A.Sol.burbuja(A.pick(["¡Tú puedes!", "¡Vamos!", "Con calma, a tu ritmo.", "¡A jugar!"]));
      if (A.ajustes().autoLeer && ex.q && !ctx.sinAutoLeer) setTimeout(() => { if (s.ex === ex && !s.resuelto) A.voz.hablar(ex.voz || ex.q); }, 350);
    }
    mostrar(false);
    s.mostrar = mostrar;
    const h = A.$(".act-titulo", cont); if (h) h.focus({ preventScroll: true });
  };

  /* ---------- Contenido visual de una opción ---------- */
  M.contenido = function (o, cls) {
    const kids = [];
    if (o.img) kids.push(A.img(o.img, { cls: "op-img", alt: o.t ? "" : undefined, decorativa: !!o.t }));
    if (o.vis) kids.push(el("span", { class: "op-vis" }, o.vis()));
    if (o.t) kids.push(el("span", { class: "op-t" }, o.t));
    return el("span", { class: cls || "op-in" }, kids);
  };

  /* =================== TIPOS BÁSICOS =================== */

  /* ---- ELEGIR: una opción correcta entre 2 o 3 ---- */
  A.TIPOS.elegir = function (ex, ctx) {
    const buenas = ex.ops.filter((o) => o.ok), malas = ex.ops.filter((o) => !o.ok);
    const n = Math.min(ctx.n, malas.length + 1);
    const ops = A.shuffle([A.pick(buenas), ...A.sample(malas, n - 1)]);
    const grid = el("div", { class: "opciones n" + ops.length + (ops.some((o) => o.img || o.vis) ? " con-img" : " solo-texto") });
    ops.forEach((o) => {
      const b = btn(M.contenido(o), () => {
        if (ctx.resuelto) return;
        if (o.ok) { b.classList.add("bien"); ctx.correcto(o.explica); }
        else { b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi"); ctx.intento(o.porque || ex.porque); }
      }, "op", { "aria-label": o.t || (o.img && A.IMG[o.img] ? A.IMG[o.img].alt : null) });
      if (o.ok) b.dataset.ok = "1";
      grid.append(b);
    });
    ctx.cuerpo.append(grid);
  };

  /* ---- ORDENAR: tocar o arrastrar los pasos en orden ---- */
  A.TIPOS.ordenar = function (ex, ctx) {
    const pasos = ex.pasos.map((p, i) => Object.assign({ i }, p));
    let sig = 0;
    const linea = el("ol", { class: "linea", "data-zone": "linea", "aria-label": "Pasos en orden" });
    pasos.forEach((_, i) => linea.append(el("li", { class: "hueco" }, el("span", { class: "num" }, String(i + 1)))));
    const pool = el("div", { class: "pool" });
    A.shuffle(pasos).forEach((p) => {
      const b = btn(M.contenido(p, "op-in"), null, "op tarjeta", { "data-item": "1", "data-i": p.i, "aria-label": p.t });
      pool.append(b);
    });
    const marcar = () => A.$$("[data-item]", pool).forEach((b) => { if (Number(b.dataset.i) === sig) b.dataset.ok = "1"; else delete b.dataset.ok; });
    marcar();
    const intentar = (b) => {
      if (ctx.resuelto) return;
      if (Number(b.dataset.i) === sig) {
        const hueco = linea.children[sig];
        b.disabled = true; b.classList.add("bien"); delete b.dataset.ok; b.removeAttribute("data-item");
        hueco.classList.add("lleno"); hueco.append(b);
        sig++; marcar();
        if (sig === pasos.length) ctx.correcto(ex.explica || "Todos los pasos están en orden.");
        else ctx.parcial("¡Bien! Ahora el paso " + (sig + 1) + ".");
      } else {
        b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi");
        ctx.intento(sig === 0 ? "Ese paso va después. ¿Qué se hace primero?" : "Ese paso va después. ¿Qué viene ahora?");
      }
    };
    ctx.cuerpo.append(linea, el("p", { class: "ayuda-txt" }, "Toca los pasos en orden, o arrástralos arriba."), pool);
    A.dnd(ctx.cuerpo, { onTap: intentar, onDrop: (b) => intentar(b) });
    ctx.pistaFn = (k) => {
      const p = pasos[sig];
      if (!p) return;
      if (k === 1) A.Sol.decir(ex.pista || "Piensa: ¿qué se hace en el paso " + (sig + 1) + "?", "point");
      else { const b = A.$("[data-ok]", pool); if (b) { b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3500); } A.Sol.decir("Es: " + p.t, "point"); }
    };
  };

  /* ---- CLASIFICAR: llevar cada cosa a su caja ---- */
  A.TIPOS.clasificar = function (ex, ctx) {
    const cant = ex.cant || [0, 4, 6, 8][ctx.nivel];
    let items = ex.items.map((x, i) => Object.assign({ i }, x));
    if (items.length > cant) {
      // al menos uno de cada caja
      const elegidos = ex.cajas.map((c) => A.pick(items.filter((x) => x.b === c.id))).filter(Boolean);
      const resto = A.shuffle(items.filter((x) => !elegidos.includes(x))).slice(0, Math.max(0, cant - elegidos.length));
      items = A.shuffle([...elegidos, ...resto]);
    } else items = A.shuffle(items);
    let faltan = items.length;
    const cajas = el("div", { class: "cajas n" + ex.cajas.length });
    ex.cajas.forEach((c) => {
      cajas.append(el("div", { class: "caja", "data-zone": "1", "data-b": c.id, tabindex: "0", role: "button", "aria-label": "Caja: " + c.t },
        el("div", { class: "caja-cab" }, c.img ? A.img(c.img, { cls: "caja-img", decorativa: true }) : null, el("strong", {}, c.t)),
        el("div", { class: "caja-dentro" })));
    });
    const pool = el("div", { class: "pool" });
    items.forEach((x) => pool.append(btn(M.contenido(x), null, "op ficha", { "data-item": "1", "data-b": x.b, "aria-label": x.t })));
    ctx.cuerpo.append(el("p", { class: "ayuda-txt" }, "Arrastra cada cosa a su caja. También puedes tocar la cosa y después la caja."), pool, cajas);
    A.dnd(ctx.cuerpo, {
      onDrop(it, zona) {
        if (ctx.resuelto) return;
        if (it.dataset.b === zona.dataset.b) {
          it.disabled = true; it.removeAttribute("data-item"); it.classList.add("bien", "mini");
          A.$(".caja-dentro", zona).append(it);
          faltan--;
          if (!faltan) ctx.correcto(ex.explica || "Todo está en su lugar.");
          else ctx.parcial("¡Bien! Va en " + A.$("strong", zona).textContent + ".");
        } else {
          it.classList.remove("casi"); void it.offsetWidth; it.classList.add("casi");
          ctx.intento("Eso no va en " + A.$("strong", zona).textContent + ".");
        }
      }
    });
    ctx.pistaFn = () => {
      const it = A.$("[data-item]", pool); if (!it) return;
      const z = A.$(`.caja[data-b="${it.dataset.b}"]`, cajas);
      [it, z].forEach((e) => { e.classList.add("brilla"); setTimeout(() => e.classList.remove("brilla"), 3500); });
      A.Sol.decir(it.getAttribute("aria-label") + " va en " + A.$("strong", z).textContent + ".", "point");
    };
  };

  /* ---- UNIR: emparejar (palabra con imagen, número con servicio...) ---- */
  A.TIPOS.unir = function (ex, ctx) {
    const cant = ex.cant || [0, 3, 4, 5][ctx.nivel];
    const pares = A.sample(ex.pares, Math.min(cant, ex.pares.length)).map((p, i) => Object.assign({ i }, p));
    let faltan = pares.length, color = 0;
    const izq = el("div", { class: "col-unir" }), der = el("div", { class: "col-unir" });
    A.shuffle(pares).forEach((p) => izq.append(btn(M.contenido(p.a), null, "op ficha", { "data-item": "1", "data-i": p.i, "aria-label": p.a.t || "Elemento" })));
    A.shuffle(pares).forEach((p) => der.append(el("div", { class: "op ficha destino", "data-zone": "1", "data-i": p.i, tabindex: "0", role: "button", "aria-label": "Unir con " + (p.b.t || "") }, M.contenido(p.b))));
    ctx.cuerpo.append(el("p", { class: "ayuda-txt" }, ex.ayuda || "Toca un elemento de la izquierda y luego su pareja de la derecha."), el("div", { class: "unir" }, izq, der));
    A.dnd(ctx.cuerpo, {
      onDrop(it, z) {
        if (ctx.resuelto || z.classList.contains("unido")) return;
        if (it.dataset.i === z.dataset.i) {
          color++;
          [it, z].forEach((e) => { e.classList.add("unido", "c" + (color % 6)); e.removeAttribute("data-item"); e.removeAttribute("data-zone"); });
          it.disabled = true;
          faltan--;
          if (!faltan) ctx.correcto(ex.explica || "Uniste todas las parejas.");
          else ctx.parcial("¡Pareja correcta!");
        } else {
          it.classList.remove("casi"); void it.offsetWidth; it.classList.add("casi");
          ctx.intento("Esa no es su pareja.");
        }
      }
    });
    ctx.pistaFn = () => {
      const it = A.$("[data-item]", izq); if (!it) return;
      const z = A.$(`[data-zone][data-i="${it.dataset.i}"]`, der);
      [it, z].forEach((e) => { e.classList.add("brilla"); setTimeout(() => e.classList.remove("brilla"), 3500); });
      A.Sol.decir("Mira las dos cosas que brillan. Son pareja.", "point");
    };
  };

  /* ---- EXPLORAR: tocar cada tarjeta para conocerla. Termina al conocerlas todas ---- */
  A.TIPOS.explorar = function (ex, ctx) {
    const vistos = new Set();
    const info = el("div", { class: "explora-info", "aria-live": "polite" }, el("p", {}, ex.inicio || "Toca una tarjeta para conocerla."));
    const grid = el("div", { class: "explora-grid" });
    ex.items.forEach((x, i) => {
      const b = btn(M.contenido(x), () => {
        vistos.add(i); b.classList.add("visto");
        info.replaceChildren(
          x.img ? A.img(x.img, { cls: "explora-img" }) : x.vis ? el("div", { class: "explora-vis" }, x.vis()) : null,
          el("div", {}, el("h2", {}, x.t), x.info ? el("p", {}, x.info) : null,
            btn("🔊 Escuchar", () => A.voz.hablar(x.voz || x.t + ". " + (x.info || ""), { forzar: true }), "btn sec")));
        A.voz.hablar(x.voz || x.t + ". " + (x.info || ""));
        if (vistos.size === ex.items.length) ctx.correcto(ex.explica || "Conociste todas las tarjetas.");
        else ctx.parcial("Te faltan " + (ex.items.length - vistos.size) + ".");
      }, "op ficha", { "aria-label": x.t });
      grid.append(b);
    });
    ctx.cuerpo.append(info, grid);
    ctx.pistaFn = () => {
      const b = A.$$(".ficha", grid).find((x) => !x.classList.contains("visto"));
      if (b) { b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3500); }
      A.Sol.decir("Toca la tarjeta que brilla.", "point");
    };
  };
})();
