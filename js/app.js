/* =====================================================================
   APRENDO · app.js
   Pantallas, navegación (Inicio, Volver, Salir), mascota Sol, perfiles,
   ajustes de accesibilidad, logros y modo cuidador con PIN.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn, $, $$ } = A;
  const App = (A.App = {});
  const pantalla = () => $("#pantalla");
  const AVATARES = ["🌻", "🦙", "🐱", "🐶", "🦋", "🚀", "⚽", "🎨", "🎵", "🌈", "🐢", "⭐", "🧑🏽", "👩🏻", "👨🏾", "👵🏽"];

  /* =================== SOL, la mascota =================== */
  const Sol = (A.Sol = {});
  let timerBurbuja = 0;
  /** Sol habla: muestra el texto y lo dice en voz alta. */
  Sol.decir = function (texto, anim = "wave") {
    const b = $("#burbuja");
    if (b) b.textContent = texto;
    clearTimeout(timerBurbuja);
    // Las pistas también se ven escritas junto al ejercicio
    if (anim === "point" && document.body.dataset.pantalla === "actividad" && A.Motor.fbActual) {
      A.Motor.fbActual.className = "ej-fb parcial"; A.Motor.fbActual.textContent = "💡 " + texto;
    }
    A.voz.hablar(texto);
    Sol.mover(anim);
  };
  /** Sol solo muestra el texto, sin hablar (para no hablar a cada toque). */
  Sol.burbuja = function (texto, anim) {
    const b = $("#burbuja");
    if (b) b.textContent = texto;
    if (anim) Sol.mover(anim);
  };
  Sol.mover = function (anim) {
    const s = $("#sol");
    if (!s || !A.ajustes().anim) return;
    s.classList.remove("wave", "jump", "cheer", "dance", "animo", "point");
    void s.getBoundingClientRect();
    s.classList.add(anim);
  };
  Sol.celebrar = function () {
    // Estrella grande en el centro (se ve aunque las animaciones estén apagadas, pero sin moverse)
    const pop = el("div", { class: "celebra-pop", "aria-hidden": "true" }, A.pick(["⭐", "🌟", "🎉", "👏", "🏅"]));
    document.body.append(pop);
    setTimeout(() => pop.remove(), 1300);
    if (!A.ajustes().anim) return;
    const caja = $("#confeti");
    for (let i = 0; i < 14; i++) {
      const c = el("span", { class: "conf", style: { left: Math.random() * 100 + "%", animationDelay: Math.random() * 0.4 + "s" } }, ["⭐", "🌻", "✨"][i % 3]);
      caja.append(c);
      setTimeout(() => c.remove(), 2600);
    }
  };
  function pintarPetalos() {
    let m = "";
    for (let i = 0; i < 12; i++) m += `<ellipse cx="100" cy="42" rx="17" ry="30" fill="#ffc400" stroke="#e59a00" stroke-width="2.5" transform="rotate(${i * 30} 100 90)"/>`;
    $("#petalos").innerHTML = m;
  }

  /* =================== Ajustes visuales =================== */
  App.aplicarAjustes = function () {
    const a = A.ajustes(), h = document.documentElement;
    h.classList.remove("tam0", "tam1", "tam2");
    h.classList.add("tam" + a.tam);
    h.classList.toggle("contraste", a.contraste);
    h.classList.toggle("sin-anim", !a.anim);
    document.body.classList.toggle("sin-sol", !a.sol);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = a.contraste ? "#000000" : "#0b4f8a";
  };

  /* =================== Navegación ===================
     Cada pantalla se guarda en el historial del navegador,
     así el botón "atrás" del celular también funciona. */
  const PANT = {};
  let actual = { p: "bienvenida", args: {} };
  App.ir = function (p, args = {}, reemplazar = false) {
    const st = { p, args, prof: (history.state && history.state.prof || 0) + (reemplazar ? 0 : 1) };
    try { reemplazar ? history.replaceState(st, "") : history.pushState(st, ""); } catch (e) {}
    mostrar(st);
  };
  function mostrar(st) {
    A.Motor.cerrar();
    actual = st;
    document.body.dataset.pantalla = st.p;
    document.body.dataset.grupo = A.grupo || "";
    const f = PANT[st.p] || PANT.inicio;
    pantalla().replaceChildren();
    f(st.args || {});
    window.scrollTo(0, 0);
    const h = $("h1", pantalla());
    if (h && st.p !== "actividad") { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  window.addEventListener("popstate", (e) => { if (e.state && e.state.p) mostrar(e.state); else App.inicio(); });
  App.volver = () => { if (history.state && history.state.prof > 1) history.back(); else App.inicio(); };
  App.inicio = () => {
    const p = A.perfil();
    if (!p) return App.ir("bienvenida");
    if (!A.grupo) return App.ir("grupo");
    App.ir("inicio");
  };
  App.salir = () => {
    A.Motor.cerrar();
    A.guardar();
    const n = A.perfil() && A.perfil().nombre;
    App.ir("bienvenida", { despedida: true });
    Sol.decir("¡Hasta pronto" + (n ? ", " + n : "") + "! Guardé tu avance.", "wave");
  };

  /* =================== Componentes =================== */
  const tarjeta = (img, titulo, desc, onclick, extra = {}) =>
    btn([A.img(img, { cls: "tarjeta-img", decorativa: true }), el("span", { class: "tarjeta-txt" }, el("strong", {}, titulo), desc ? el("small", {}, desc) : null, extra.pie || null)],
      onclick, "tarjeta " + (extra.cls || ""), Object.assign({ "aria-label": titulo + (desc ? ". " + desc : "") }, extra.attrs || {}));
  const barra = (pct, etiqueta) => el("div", { class: "barra", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": Math.round(pct), "aria-label": etiqueta },
    el("i", { style: { width: Math.min(100, pct) + "%" } }));
  const hechosCat = (cat) => A.actsDe(cat, A.grupo).reduce((s, a) => s + A.Progreso.de(a.id).hechos, 0);

  /** Ventana de confirmación accesible (sin alert ni confirm del navegador) */
  App.confirmar = (mensaje, si = "Sí", no = "No") => new Promise((ok) => {
    const prev = document.activeElement;
    const cerrar = (v) => { capa.remove(); if (prev) prev.focus(); ok(v); };
    const bSi = btn(si, () => cerrar(true), "btn"), bNo = btn(no, () => cerrar(false), "btn sec");
    const capa = el("div", { class: "modal-capa", onkeydown: (e) => { if (e.key === "Escape") cerrar(false); } },
      el("div", { class: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "modalTxt" }, el("p", { id: "modalTxt" }, mensaje), el("div", { class: "fila-btns" }, bNo, bSi)));
    document.body.append(capa);
    A.voz.hablar(mensaje);
    bNo.focus();
  });
  App.aviso = (texto) => {
    const t = el("div", { class: "aviso", role: "status" }, texto);
    document.body.append(t);
    setTimeout(() => t.remove(), 3500);
  };
  App.nuevoSticker = (s) => {
    A.sfx.premio();
    const t = el("div", { class: "aviso sticker", role: "status" }, el("span", { class: "sticker-big" }, s), " ¡Ganaste un sticker nuevo!");
    document.body.append(t);
    Sol.burbuja("¡Ganaste un sticker nuevo!", "dance");
    setTimeout(() => t.remove(), 4200);
  };
  App.alProgresar = () => pintarPerfil();
  function pintarPerfil() {
    const p = A.perfil();
    $("#bLogros .ico").textContent = p ? p.avatar : "🏆";
    $("#bLogros .lbl").textContent = p && p.nombre ? p.nombre.split(" ")[0] : "Logros";
  }
  App.pintarPerfil = pintarPerfil;

  /* =================== PANTALLAS =================== */

  /* ---- Bienvenida: elegir o crear perfil ---- */
  PANT.bienvenida = function (args) {
    const perfiles = Object.values(A.datos.perfiles);
    const cont = el("section", { class: "bienvenida" },
      el("div", { class: "hero" },
        el("div", {}, el("h1", {}, args.despedida ? "¡Hasta pronto!" : "¡Hola! Bienvenido a APRENDO"),
          el("p", { class: "lead" }, "Aprender para la vida, a tu ritmo."),
          btn("🔊 Escuchar", () => A.voz.hablar("Hola. Bienvenido a APRENDO. Elige tu nombre o crea uno nuevo.", { forzar: true }), "btn sec")),
        el("div", { class: "hero-arte", "aria-hidden": "true" }, "🌻")),
      el("h2", {}, perfiles.length ? "¿Quién va a aprender hoy?" : "Vamos a empezar"));
    const grid = el("div", { class: "grid-tarjetas" });
    perfiles.sort((a, b) => (b.ultimoUso || 0) - (a.ultimoUso || 0)).forEach((p) => grid.append(
      btn([el("span", { class: "avatar-grande", "aria-hidden": "true" }, p.avatar), el("strong", {}, p.nombre || "Sin nombre"), el("small", {}, p.grupo ? A.GRUPOS[p.grupo].t : "")],
        () => { A.datos.actual = p.id; p.ultimoUso = Date.now(); A.grupo = p.grupo; A.guardar(); App.aplicarAjustes(); pintarPerfil(); Sol.burbuja("¡Hola" + (p.nombre ? ", " + p.nombre : "") + "!", "wave"); App.inicio(); },
        "tarjeta perfil-card", { "aria-label": "Entrar como " + (p.nombre || "perfil sin nombre") })));
    grid.append(btn([el("span", { class: "avatar-grande", "aria-hidden": "true" }, "➕"), el("strong", {}, "Nuevo perfil"), el("small", {}, "Nombre y dibujo")], () => App.ir("perfil", { nuevo: true }), "tarjeta perfil-card nuevo"));
    cont.append(grid, el("p", { class: "nota" }, "💡 Tu avance se guarda solo en este equipo. No pedimos datos personales."));
    pantalla().append(cont);
  };

  /* ---- Crear o editar perfil ---- */
  PANT.perfil = function (args) {
    const p = args.nuevo ? null : A.perfil();
    let avatar = p ? p.avatar : "🌻";
    const inp = el("input", { type: "text", id: "nombrePerfil", class: "input-grande", maxlength: "24", value: p ? p.nombre : "", autocomplete: "off" });
    const avs = el("div", { class: "avatares", role: "radiogroup", "aria-label": "Elige tu dibujo" });
    AVATARES.forEach((a) => {
      const b = btn(a, () => { avatar = a; $$(".av", avs).forEach((x) => x.setAttribute("aria-checked", String(x === b))); A.sfx.toque(); }, "av", { role: "radio", "aria-checked": String(a === avatar), "aria-label": "Dibujo " + a });
      avs.append(b);
    });
    pantalla().append(el("section", { class: "panel" },
      el("h1", {}, p ? "Mi perfil" : "Nuevo perfil"),
      el("label", { class: "campo", for: "nombrePerfil" }, el("span", {}, "¿Cómo te llamas? (puedes dejarlo vacío)"), inp),
      el("h2", {}, "Elige tu dibujo"), avs,
      el("div", { class: "fila-btns" }, btn("✔ Guardar", () => {
        if (p) { p.nombre = inp.value.trim().slice(0, 24); p.avatar = avatar; A.guardar(); pintarPerfil(); App.volver(); }
        else { const n = A.nuevoPerfil(inp.value.trim(), avatar); n.ultimoUso = Date.now(); A.grupo = null; A.guardar(); App.aplicarAjustes(); pintarPerfil(); App.ir("grupo"); }
      }, "btn"))));
  };

  /* ---- Elegir grupo de edad ---- */
  PANT.grupo = function () {
    const cont = el("section", {}, el("h1", {}, "¿En qué grupo estás?"), el("p", { class: "lead" }, "El contenido cambia según la edad."));
    const grid = el("div", { class: "grid-tarjetas tres" });
    Object.entries(A.GRUPOS).forEach(([k, g]) => grid.append(tarjeta(g.img, g.t, g.desc, () => {
      A.grupo = k; const p = A.perfil(); if (p) { p.grupo = k; A.guardar(); }
      Sol.burbuja(g.saludo, "wave"); App.ir("inicio", {}, true);
    }, { cls: "grupo-card g-" + k })));
    cont.append(grid);
    pantalla().append(cont);
  };

  /* ---- Inicio del grupo: secciones y categorías ---- */
  PANT.inicio = function () {
    if (!A.grupo) return PANT.grupo();
    const p = A.perfil();
    const cont = el("section", { class: "inicio" },
      el("div", { class: "cabecera" }, el("h1", {}, "¡Hola" + (p && p.nombre ? ", " + p.nombre : "") + "!"),
        btn("Cambiar de grupo (" + A.GRUPOS[A.grupo].t + ")", () => App.ir("grupo"), "btn sec chico")));
    // Continuar donde me quedé
    if (p && p.ultimo && p.ultimo.grupo === A.grupo && A.actividad(p.ultimo.act)) {
      const act = A.actividad(p.ultimo.act), n = A.Progreso.nivel(act.id);
      cont.append(btn([A.img(act.img, { cls: "tarjeta-img", decorativa: true }), el("span", { class: "tarjeta-txt" }, el("small", {}, "Continuar donde me quedé"), el("strong", {}, A.titulo(act)), el("small", {}, "Nivel: " + ["", "Fácil", "Medio", "Difícil"][n]))],
        () => App.ir("actividad", { id: act.id }), "tarjeta continuar"));
    }
    // Niños: fila grande de juegos para empezar a jugar con un solo toque
    if (A.grupo === "ninos") {
      const juegos = ["j-rompe", "vida-mesa", "vida-dientes", "j-memoria", "j-colorear", "des-cuerpo", "des-animales", "j-atrapar"].map(A.actividad).filter(Boolean);
      const fila = el("div", { class: "a-jugar" });
      juegos.forEach((a, i) => fila.append(btn([A.img(a.img, { cls: "aj-img", decorativa: true }), el("span", {}, A.titulo(a))], () => App.ir("actividad", { id: a.id }), "aj-btn c" + (i % 6), { "aria-label": A.titulo(a) })));
      cont.append(el("h2", { class: "sec-titulo" }, el("span", { "aria-hidden": "true" }, "🎈 "), "¡A jugar!"), fila);
    }
    A.SECCIONES.forEach((sec) => {
      const cats = sec.cats.filter((c) => A.catsDe(A.grupo).includes(c));
      if (!cats.length) return;
      const grid = el("div", { class: "grid-tarjetas" });
      cats.forEach((c) => {
        const h = hechosCat(c);
        grid.append(tarjeta(A.CATEGORIAS[c].img, A.tituloCat(c), "", () => App.ir("categoria", { cat: c }),
          { cls: "cat-card", attrs: { style: "--c:" + A.CATEGORIAS[c].color }, pie: el("span", { class: "mini-prog" }, barra(Math.min(100, h * 2), "Avance en " + A.tituloCat(c))) }));
      });
      cont.append(el("h2", { class: "sec-titulo" }, el("span", { "aria-hidden": "true" }, sec.icono + " "), sec.t), grid);
    });
    pantalla().append(cont);
  };

  /* ---- Categoría: lista de actividades ---- */
  PANT.categoria = function ({ cat }) {
    if (!A.CATEGORIAS[cat] || !A.grupo) return App.inicio();
    const cont = el("section", { style: "--c:" + A.CATEGORIAS[cat].color }, el("h1", {}, A.tituloCat(cat)));
    const grid = el("div", { class: "grid-tarjetas" });
    A.actsDe(cat, A.grupo).forEach((a) => {
      const pr = A.Progreso.de(a.id), n = A.Progreso.nivel(a.id);
      grid.append(tarjeta(a.img, A.titulo(a), A.grupo === "ninos" ? "" : a.desc, () => App.ir("actividad", { id: a.id }),
        { cls: "act-card", pie: el("span", { class: "estrellas", "aria-label": "Nivel " + n + " de 3" }, "★".repeat(n) + "☆".repeat(3 - n)) }));
    });
    cont.append(grid);
    pantalla().append(cont);
  };

  /* ---- Actividad ---- */
  PANT.actividad = function ({ id }) {
    const act = A.actividad(id);
    if (!act || !A.grupo) return App.inicio();
    const p = A.perfil();
    if (p) { p.ultimo = { grupo: A.grupo, act: id, cat: act.cat, t: Date.now() }; A.guardar(); }
    const cont = el("section", { class: "actividad", style: "--c:" + A.CATEGORIAS[act.cat].color });
    pantalla().append(cont);
    A.Motor.abrir(act, cont);
  };

  /* ---- Mis logros ---- */
  function plantaSVG(total) {
    const etapa = total >= 100 ? 5 : total >= 60 ? 4 : total >= 30 ? 3 : total >= 15 ? 2 : total >= 5 ? 1 : 0;
    const alto = [0, 40, 80, 120, 150, 170][etapa];
    let s = `<svg viewBox="0 0 200 260" class="planta" role="img" aria-label="Tu girasol: etapa ${etapa + 1} de 6"><rect x="40" y="215" width="120" height="40" rx="8" fill="#b5651d"/><rect x="30" y="205" width="140" height="18" rx="6" fill="#8b4513"/>`;
    if (etapa === 0) s += `<ellipse cx="100" cy="205" rx="10" ry="7" fill="#7a4b25"/>`;
    else {
      s += `<rect x="96" y="${205 - alto}" width="8" height="${alto}" fill="#3f9a4b"/>`;
      if (etapa >= 2) s += `<ellipse cx="80" cy="${205 - alto * 0.4}" rx="20" ry="8" fill="#4caf50"/><ellipse cx="120" cy="${205 - alto * 0.6}" rx="20" ry="8" fill="#4caf50"/>`;
      if (etapa === 1) s += `<ellipse cx="90" cy="${205 - alto}" rx="12" ry="6" fill="#66bb6a"/><ellipse cx="110" cy="${205 - alto}" rx="12" ry="6" fill="#66bb6a"/>`;
      if (etapa === 3) s += `<circle cx="100" cy="${205 - alto}" r="14" fill="#9ccc65"/>`;
      if (etapa >= 4) {
        const cy = 205 - alto, r = etapa === 5 ? 32 : 24;
        for (let i = 0; i < 12; i++) s += `<ellipse cx="100" cy="${cy - r}" rx="${r * 0.4}" ry="${r * 0.75}" fill="#ffc400" transform="rotate(${i * 30} 100 ${cy})"/>`;
        s += `<circle cx="100" cy="${cy}" r="${r * 0.7}" fill="#7a4b25"/>`;
        if (etapa === 5) s += `<circle cx="92" cy="${cy - 3}" r="3" fill="#fff"/><circle cx="108" cy="${cy - 3}" r="3" fill="#fff"/><path d="M90 ${cy + 7} Q100 ${cy + 15} 110 ${cy + 7}" stroke="#fff" stroke-width="3" fill="none"/>`;
      }
    }
    return { svg: s + "</svg>", etapa, siguiente: [5, 15, 30, 60, 100, null][etapa] };
  }
  PANT.logros = function () {
    const p = A.perfil(), total = A.Progreso.total();
    const pl = plantaSVG(total);
    const cont = el("section", {}, el("h1", {}, "Mis logros"));
    const arte = el("div", { class: "planta-caja" }); arte.innerHTML = pl.svg;
    cont.append(el("div", { class: "logros-top panel" }, arte, el("div", {},
      el("p", { class: "numero-grande" }, String(total)), el("p", {}, "ejercicios terminados"),
      el("p", {}, pl.siguiente ? "Tu girasol crece cuando terminas ejercicios. Faltan " + (pl.siguiente - total) + " para que crezca." : "¡Tu girasol está completo! Sigue aprendiendo."),
      btn("🔊 Escuchar", () => A.voz.hablar("Terminaste " + total + " ejercicios. ¡Muy bien!", { forzar: true }), "btn sec"))));
    // Stickers
    const st = el("div", { class: "stickers" });
    A.STICKERS.forEach((s) => { const tiene = p && p.stickers.includes(s); st.append(el("span", { class: "sticker" + (tiene ? "" : " bloqueado"), "aria-label": tiene ? "Sticker " + s : "Sticker por ganar" }, tiene ? s : "?")); });
    cont.append(el("h2", {}, "Mis stickers"), el("p", {}, "Ganas un sticker cada 5 ejercicios terminados."), st);
    // Medallas y avance por tema
    const lista = el("div", { class: "lista-avance" });
    A.catsDe(A.grupo || "ninos").forEach((c) => {
      const h = hechosCat(c);
      const med = h >= 60 ? "🥇" : h >= 30 ? "🥈" : h >= 10 ? "🥉" : "";
      lista.append(el("div", { class: "fila-avance" }, A.img(A.CATEGORIAS[c].img, { cls: "mini-img", decorativa: true }), el("div", {}, el("strong", {}, A.tituloCat(c) + " " + med), barra(Math.min(100, (h / 60) * 100), "Avance en " + A.tituloCat(c)), el("small", {}, h + " ejercicios · medallas a los 10, 30 y 60"))));
    });
    cont.append(el("h2", {}, "Mi avance por tema"), lista,
      el("div", { class: "fila-btns" }, btn("✏️ Editar mi perfil", () => App.ir("perfil"), "btn sec")));
    pantalla().append(cont);
  };

  /* ---- Ajustes de accesibilidad ---- */
  PANT.ajustes = function () {
    const a = A.ajustes();
    const fila = (titulo, ...ctrl) => el("div", { class: "ajuste" }, el("span", { class: "ajuste-t" }, titulo), el("div", { class: "ajuste-c" }, ctrl));
    const grupoBtns = (valores, actualV, onSel, nombre) => {
      const g = el("div", { class: "segmentos", role: "radiogroup", "aria-label": nombre });
      valores.forEach(([v, t]) => { const b = btn(t, () => { onSel(v); A.guardar(); App.aplicarAjustes(); $$("button", g).forEach((x) => x.setAttribute("aria-checked", String(x === b))); }, "seg", { role: "radio", "aria-checked": String(v === actualV) }); g.append(b); });
      return g;
    };
    const interruptor = (clave, nombre, alCambiar) => {
      const b = btn(a[clave] ? "Sí" : "No", () => { a[clave] = !a[clave]; b.textContent = a[clave] ? "Sí" : "No"; b.setAttribute("aria-checked", String(a[clave])); A.guardar(); App.aplicarAjustes(); alCambiar && alCambiar(a[clave]); }, "interruptor", { role: "switch", "aria-checked": String(a[clave]), "aria-label": nombre });
      return b;
    };
    A.voz.cargar();
    const sel = el("select", { class: "select-grande", "aria-label": "Elegir voz", onchange: (e) => { a.vozNombre = e.target.value; A.guardar(); A.voz.hablar("Hola, esta es mi voz.", { forzar: true }); } },
      A.voz.lista.length ? A.voz.lista.map((v) => el("option", { value: v.name, selected: v.name === (A.voz.elegida() || {}).name }, v.name + " (" + v.lang + ")")) : el("option", {}, "Voz del sistema"));
    pantalla().append(el("section", { class: "panel ajustes" }, el("h1", {}, "Ajustes"),
      fila("Tamaño de letra", grupoBtns([[0, "Normal"], [1, "Grande"], [2, "Extra grande"]], a.tam, (v) => (a.tam = v), "Tamaño de letra")),
      fila("Alto contraste", interruptor("contraste", "Alto contraste")),
      fila("Leer en voz alta", interruptor("voz", "Leer en voz alta", (v) => v && A.voz.hablar("Voz activada.", { forzar: true }))),
      fila("Leer la pregunta al aparecer", interruptor("autoLeer", "Leer la pregunta automáticamente")),
      fila("Velocidad de la voz", grupoBtns([["lenta", "🐢 Lenta"], ["normal", "Normal"]], a.velocidad, (v) => { a.velocidad = v; A.voz.hablar("Así hablo ahora.", { forzar: true }); }, "Velocidad de la voz")),
      fila("Voz", sel, btn("🔊 Probar", () => A.voz.hablar("Hola, soy Sol. Así suena mi voz.", { forzar: true }), "btn sec")),
      fila("Animaciones", interruptor("anim", "Animaciones")),
      fila("Sonidos de juego", interruptor("sonidos", "Sonidos de juego")),
      fila("Mostrar a Sol", interruptor("sol", "Mostrar a Sol")),
      A.voz.ok ? null : el("p", { class: "nota" }, "Este navegador no tiene voz. Prueba con Chrome o Safari actualizados."),
      el("div", { class: "fila-btns" }, btn("👤 Cambiar de perfil", () => App.ir("bienvenida"), "btn sec"), btn("🔒 Modo cuidador o docente", () => App.ir("cuidador"), "btn sec"))));
  };

  /* ---- Modo cuidador o docente (con PIN) ---- */
  let cuidadorOk = false;
  function tecladoPIN(titulo, alTerminar) {
    let pin = "";
    const vis = el("div", { class: "tel-monto", "aria-live": "polite" }, "_ _ _ _");
    const pintar = () => (vis.textContent = ("•".repeat(pin.length) + "_".repeat(4 - pin.length)).split("").join(" "));
    return el("section", { class: "panel pin" }, el("h1", {}, titulo), vis,
      A.tecladoNum((k) => { if (k === "⌫") pin = pin.slice(0, -1); else if (pin.length < 4) pin += k; pintar(); if (pin.length === 4) { const v = pin; pin = ""; setTimeout(() => { pintar(); alTerminar(v); }, 150); } }));
  }
  PANT.cuidador = function (args) {
    if (!A.datos.pin) {
      const crear = (primero) => pantalla().replaceChildren(tecladoPIN(primero ? "Repite el PIN" : "Crea un PIN de 4 números para el modo cuidador", (v) => {
        if (!primero) return crear(v);
        if (v !== primero) { App.aviso("Los PIN no coinciden. Prueba otra vez."); return crear(null); }
        A.datos.pin = v; A.guardar(); cuidadorOk = true; App.aviso("PIN guardado."); PANT.cuidador({});
      }));
      return crear(null);
    }
    if (!cuidadorOk) {
      pantalla().replaceChildren(tecladoPIN("Escribe el PIN del cuidador", (v) => {
        if (v === A.datos.pin) { cuidadorOk = true; PANT.cuidador({}); }
        else App.aviso("PIN incorrecto. Inténtalo otra vez.");
      }));
      pantalla().append(el("p", { class: "nota" }, "¿Olvidaste el PIN? ",
        btn("Quitar el PIN y borrar el progreso de todos", async () => {
          if (await App.confirmar("Esto borra el PIN y el avance de todos los perfiles. ¿Continuar?", "Sí, borrar", "Cancelar")) {
            Object.values(A.datos.perfiles).forEach((p) => { p.progreso = {}; p.stickers = []; p.ultimo = null; });
            A.datos.pin = null; A.guardar(); App.aviso("Se borró el PIN y el progreso."); App.ir("cuidador", {}, true);
          }
        }, "btn-link")));
      return;
    }
    const p = A.perfil();
    pantalla().replaceChildren();
    if (!p) { pantalla().append(el("section", { class: "panel" }, el("h1", {}, "Modo cuidador"), el("p", {}, "Primero crea o elige un perfil."), btn("Ir a perfiles", () => App.ir("bienvenida"), "btn"))); return; }
    const a = A.ajustes();
    const segm = (valores, actualV, onSel, nombre) => {
      const g = el("div", { class: "segmentos", role: "radiogroup", "aria-label": nombre });
      valores.forEach(([v, t]) => { const b = btn(t, () => { onSel(v); A.guardar(); $$("button", g).forEach((x) => x.setAttribute("aria-checked", String(x === b))); }, "seg", { role: "radio", "aria-checked": String(v === actualV) }); g.append(b); });
      return g;
    };
    // Informe
    const filas = Object.entries(p.progreso).filter(([, r]) => r.hechos > 0).sort((x, y) => y[1].ultima - x[1].ultima);
    const tabla = filas.length ? el("table", { class: "informe" },
      el("thead", {}, el("tr", {}, el("th", {}, "Actividad"), el("th", {}, "Hechos"), el("th", {}, "Nivel"), el("th", {}, "Última vez"))),
      el("tbody", {}, filas.map(([id, r]) => { const act = A.actividad(id); return el("tr", {}, el("td", {}, act ? A.titulo(act) : id), el("td", {}, r.hechos), el("td", {}, ["", "Fácil", "Medio", "Difícil"][r.nivel]), el("td", {}, r.ultima ? new Date(r.ultima).toLocaleDateString("es-PE") + " " + new Date(r.ultima).toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }) : "—")); })))
      : el("p", {}, "Todavía no hay ejercicios terminados.");
    const c = p.contacto || (p.contacto = {});
    const campo = (k, t, tipo) => el("label", { class: "campo" }, el("span", {}, t), el("input", { type: tipo || "text", value: c[k] || "", autocomplete: "off", oninput: (e) => { c[k] = e.target.value.slice(0, 80); A.guardar(); } }));
    const perfiles = el("ul", { class: "lista-perfiles" });
    Object.values(A.datos.perfiles).forEach((x) => perfiles.append(el("li", {}, el("span", {}, x.avatar + " " + (x.nombre || "Sin nombre") + (x.id === p.id ? " (actual)" : "")),
      x.id === p.id ? null : btn("Borrar perfil", async () => { if (await App.confirmar("¿Borrar el perfil de " + (x.nombre || "sin nombre") + " y todo su avance?", "Sí, borrar", "Cancelar")) { delete A.datos.perfiles[x.id]; A.guardar(); PANT.cuidador({}); } }, "btn sec chico"))));
    pantalla().append(el("section", { class: "panel cuidador" },
      el("h1", {}, "Modo cuidador o docente"),
      el("p", {}, "Perfil: ", el("strong", {}, p.avatar + " " + (p.nombre || "Sin nombre")), " · Grupo: " + (p.grupo ? A.GRUPOS[p.grupo].t : "sin elegir") + " · Total: " + A.Progreso.total() + " ejercicios"),
      el("h2", {}, "¿Qué practicó?"), tabla,
      el("div", { class: "fila-btns" }, btn("🖨️ Imprimir informe", () => window.print(), "btn sec")),
      el("h2", {}, "Aprendizaje"),
      el("div", { class: "ajuste" }, el("span", { class: "ajuste-t" }, "Nivel"), segm([[0, "Automático"], [1, "Fácil"], [2, "Medio"], [3, "Difícil"]], a.nivelFijo, (v) => (a.nivelFijo = v), "Nivel")),
      el("div", { class: "ajuste" }, el("span", { class: "ajuste-t" }, "Número de opciones"), segm([[0, "Según nivel"], [2, "2 opciones"], [3, "3 opciones"]], a.opciones, (v) => (a.opciones = v), "Número de opciones")),
      el("div", { class: "ajuste" }, el("span", { class: "ajuste-t" }, "Voz"), segm([[true, "Activada"], [false, "Desactivada"]], a.voz, (v) => (a.voz = v), "Voz")),
      el("div", { class: "ajuste" }, el("span", { class: "ajuste-t" }, "Leer preguntas solas"), segm([[true, "Sí"], [false, "No"]], a.autoLeer, (v) => (a.autoLeer = v), "Leer preguntas solas")),
      el("h2", {}, "Datos para practicar «Mi dirección y mi teléfono»"),
      el("p", { class: "nota" }, "Opcional. Se guardan solo en este equipo y solo se usan en esa actividad."),
      campo("direccion", "Dirección"), campo("distrito", "Distrito"), campo("telefono", "Teléfono de contacto", "tel"), campo("nombre", "Nombre del contacto (ej.: mi mamá)"),
      el("h2", {}, "Perfiles en este equipo"), perfiles,
      el("h2", {}, "Otras opciones"),
      el("div", { class: "fila-btns" },
        btn("🔁 Reiniciar el progreso de este perfil", async () => { if (await App.confirmar("¿Borrar todo el avance de " + (p.nombre || "este perfil") + "?", "Sí, reiniciar", "Cancelar")) { p.progreso = {}; p.stickers = []; p.ultimo = null; A.guardar(); App.aviso("Progreso reiniciado."); PANT.cuidador({}); } }, "btn sec"),
        btn("🔑 Cambiar PIN", () => { A.datos.pin = null; A.guardar(); PANT.cuidador({}); }, "btn sec"),
        btn("🔒 Salir del modo cuidador", () => { cuidadorOk = false; App.volver(); }, "btn")),
      el("h2", {}, "Créditos"),
      el("p", { class: "nota" }, "Pictogramas: los pictogramas definitivos de la carpeta imagenes/pictogramas y imagenes/personas deben ser de ARASAAC (https://arasaac.org), autor Sergio Palao, propiedad del Gobierno de Aragón (España), con licencia Creative Commons BY-NC-SA. Mientras no estén, APRENDO muestra dibujos temporales propios.")));
  };

  /* ---- Pantalla de ayuda/créditos simple para cuando falta algo ---- */
  PANT.desconocida = () => App.inicio();

  /* =================== Arranque =================== */
  function iniciar() {
    pintarPetalos();
    const p = A.perfil();
    if (p) A.grupo = p.grupo;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches && !p) A.ajustes().anim = false;
    App.aplicarAjustes();
    pintarPerfil();
    $("#bInicio").addEventListener("click", () => App.inicio());
    $("#bVolver").addEventListener("click", () => App.volver());
    $("#bSalir").addEventListener("click", () => App.salir());
    $("#bAjustes").addEventListener("click", () => App.ir("ajustes"));
    $("#bLogros").addEventListener("click", () => (A.perfil() ? App.ir("logros") : App.ir("bienvenida")));
    $("#bOcultarSol").addEventListener("click", () => { A.ajustes().sol = false; A.guardar(); App.aplicarAjustes(); App.aviso("Sol se ocultó. Puedes mostrarlo en Ajustes o con el botón 🌻."); });
    $("#bMostrarSol").addEventListener("click", () => { A.ajustes().sol = true; A.guardar(); App.aplicarAjustes(); Sol.decir("¡Aquí estoy otra vez!", "wave"); });
    $("#bOirSol").addEventListener("click", () => A.voz.hablar($("#burbuja").textContent, { forzar: true }));
    $("#burbuja").addEventListener("click", () => A.voz.hablar($("#burbuja").textContent, { forzar: true }));
    const saludar = () => Sol.decir("¡Hola! Soy Sol. Estoy aquí para aprender contigo.", "wave");
    $("#sol").addEventListener("click", saludar);
    $("#sol").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); saludar(); } });
    // Pantalla inicial: si hay perfil, ir directo a su inicio
    const st = p ? (p.grupo ? { p: "inicio", args: {} } : { p: "grupo", args: {} }) : { p: "bienvenida", args: {} };
    st.prof = 1;
    try { history.replaceState(st, ""); } catch (e) {}
    mostrar(st);
    $("#burbuja").textContent = p ? "¡Hola" + (p.nombre ? ", " + p.nombre : "") + "! Elige qué quieres aprender." : "¡Hola! Soy Sol. Toca un perfil o crea uno nuevo.";
    // Service worker para usar sin internet (solo funciona desde http/https)
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
