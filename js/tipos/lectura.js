/* =====================================================================
   APRENDO · tipos/lectura.js
   Tipos: armar (letras o sílabas), escribir (teclado grande),
   trazar (con el dedo), sopa (sopa de letras), cuento (leer y responder).
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  /* ---- ARMAR una palabra con letras o sílabas ---- */
  A.TIPOS.armar = function (ex, ctx) {
    const partes = ex.partes || ex.palabra.split("");
    const extras = ex.extras != null ? ex.extras : [0, 0, 2, 3][ctx.nivel];
    const fuente = ex.silabas ? A.SILABAS_EXTRA : "ABCDEFGILMNOPRSTU".split("");
    const distractores = A.sample(fuente.filter((x) => !partes.includes(x)), extras);
    let pos = 0;
    const huecos = el("div", { class: "huecos", "data-zone": "1", "aria-label": "Palabra que vas armando" });
    partes.forEach((p) => huecos.append(el("span", { class: "hueco-letra" + (ex.silabas ? " sil" : "") }, ctx.nivel === 1 ? el("span", { class: "guia" }, p) : "")));
    const fichas = el("div", { class: "fichas" });
    A.shuffle([...partes, ...distractores]).forEach((p) =>
      fichas.append(btn(p, null, "ficha-letra" + (ex.silabas ? " sil" : ""), { "data-item": "1", "data-v": p, "aria-label": (ex.silabas ? "Sílaba " : "Letra ") + p })));
    const marcar = () => A.$$("[data-item]", fichas).forEach((f) => { if (f.dataset.v === partes[pos]) f.dataset.ok = "1"; else delete f.dataset.ok; });
    marcar();
    const poner = (f) => {
      if (ctx.resuelto || !f.dataset.item) return;
      if (f.dataset.v === partes[pos]) {
        const h = huecos.children[pos];
        h.textContent = f.dataset.v; h.classList.add("lleno");
        f.disabled = true; f.removeAttribute("data-item"); f.classList.add("usada"); delete f.dataset.ok;
        pos++; marcar();
        if (pos === partes.length) {
          ctx.correcto("Formaste la palabra " + ex.palabra + ".");
          setTimeout(() => A.voz.hablar(ex.palabra.toLowerCase()), 1600);
        }
      } else {
        f.classList.remove("casi"); void f.offsetWidth; f.classList.add("casi");
        ctx.intento(ctx.nivel === 1 ? "Busca la " + (ex.silabas ? "sílaba " : "letra ") + partes[pos] + "." : "Esa no va ahora.");
      }
    };
    ctx.cuerpo.append(huecos, fichas);
    A.dnd(ctx.cuerpo, { onTap: poner, onDrop: (f) => poner(f) });
    ctx.pistaFn = (k) => {
      if (k === 1) A.Sol.decir("La palabra es " + ex.palabra.toLowerCase() + ". Ahora va la " + (ex.silabas ? "sílaba " : "letra ") + partes[pos] + ".", "point");
      else { const f = A.$("[data-ok]", fichas); if (f) { f.classList.add("brilla"); setTimeout(() => f.classList.remove("brilla"), 3500); } A.Sol.decir("Toca la que brilla.", "point"); }
    };
  };
  A.SILABAS_EXTRA = ["MA", "PE", "LO", "SA", "TI", "NU", "CA", "BO", "RA", "DE", "FI", "GU", "LE", "MI", "PA", "TO"];

  /* ---- ESCRIBIR con un teclado grande en pantalla ---- */
  A.TIPOS.escribir = function (ex, ctx) {
    const meta = A.norm(ex.palabra).toUpperCase();
    let txt = "";
    const pantalla = el("div", { class: "escribe-pantalla", "aria-live": "polite" });
    const guia = ctx.nivel < 3 ? el("div", { class: "escribe-guia", "aria-hidden": "true" }, ex.palabra.toUpperCase()) : null;
    const pintar = () => { pantalla.textContent = txt || " "; pantalla.setAttribute("aria-label", "Escribiste: " + (txt || "nada")); };
    pintar();
    const teclado = el("div", { class: "teclado-letras" });
    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    const tocar = (l) => {
      if (ctx.resuelto) return;
      A.sfx.toque();
      if (l === "⌫") txt = txt.slice(0, -1);
      else if (l === "␣") txt += " ";
      else txt += l;
      pintar();
      const n = A.norm(txt).toUpperCase();
      if (n === meta) ctx.correcto("Escribiste " + ex.palabra + ".");
      else if (!meta.startsWith(n) && txt.length >= meta.length) ctx.intento("Revisa las letras. Puedes borrar con la flecha.");
    };
    letras.forEach((l) => teclado.append(btn(l, () => tocar(l), "tecla")));
    if (meta.includes(" ")) teclado.append(btn("espacio", () => tocar("␣"), "tecla ancha"));
    teclado.append(btn("⌫ Borrar", () => tocar("⌫"), "tecla ancha", { "aria-label": "Borrar una letra" }));
    ctx.cuerpo.append(guia, pantalla, teclado);
    ctx.pistaFn = () => {
      const n = A.norm(txt).toUpperCase();
      const ok = meta.startsWith(n) ? meta[n.length] : null;
      A.Sol.decir(ok ? "La siguiente letra es " + (ok === " " ? "un espacio" : ok) + "." : "Borra la última letra y prueba otra vez.", "point");
    };
  };

  /* ---- TRAZAR letras y números con el dedo ---- */
  A.TIPOS.trazar = function (ex, ctx) {
    const TAM = 300, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cv = el("canvas", { class: "lienzo-trazo", width: TAM * dpr, height: TAM * dpr, "aria-label": "Zona para trazar la " + (/\d/.test(ex.txt) ? "cifra " : "letra ") + ex.txt, role: "img" });
    const c = cv.getContext("2d");
    c.scale(dpr, dpr);
    const fuente = `900 ${ex.txt.length > 1 ? 150 : 230}px "Arial Rounded MT Bold", "Nunito", Arial, sans-serif`;
    // Puntos objetivo: píxeles de la letra en una cuadrícula
    const off = document.createElement("canvas"); off.width = TAM; off.height = TAM;
    const oc = off.getContext("2d");
    oc.font = fuente; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillText(ex.txt, TAM / 2, TAM / 2 + 10);
    const datos = oc.getImageData(0, 0, TAM, TAM).data, CEL = 10, objetivo = [];
    for (let y = CEL / 2; y < TAM; y += CEL) for (let x = CEL / 2; x < TAM; x += CEL) if (datos[(y * TAM + x) * 4 + 3] > 100) objetivo.push([x, y]);
    const cubiertos = new Set();
    let trazos = [], actual = null;
    const dibujar = () => {
      c.clearRect(0, 0, TAM, TAM);
      c.font = fuente; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "rgba(43,127,192,.13)"; c.fillText(ex.txt, TAM / 2, TAM / 2 + 10);
      c.setLineDash([7, 8]); c.lineWidth = 3; c.strokeStyle = "#2b7fc0"; c.strokeText(ex.txt, TAM / 2, TAM / 2 + 10);
      c.setLineDash([]); c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = 18; c.strokeStyle = "#f0a020";
      trazos.forEach((t) => { c.beginPath(); t.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (t.length === 1) c.lineTo(t[0][0] + 0.1, t[0][1]); c.stroke(); });
    };
    const punto = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * TAM / r.width, (e.clientY - r.top) * TAM / r.height]; };
    const cubrir = ([x, y]) => objetivo.forEach((p, i) => { if (Math.hypot(p[0] - x, p[1] - y) < 20) cubiertos.add(i); });
    // Precisión: qué parte de lo dibujado cae cerca de la letra (para que garabatear todo no cuente)
    const precision = () => {
      const pts = trazos.flat();
      if (!pts.length) return 0;
      const cerca = pts.filter(([x, y]) => objetivo.some((p) => Math.abs(p[0] - x) < 26 && Math.abs(p[1] - y) < 26)).length;
      return cerca / pts.length;
    };
    const revisar = () => {
      if (ctx.resuelto || !objetivo.length) return;
      const pct = cubiertos.size / objetivo.length;
      if (pct >= 0.7 && precision() < 0.6) return ctx.parcial("Trata de ir por encima de la línea de puntos. Puedes borrar y empezar otra vez.");
      if (pct >= 0.7) ctx.correcto("Trazaste la " + (/\d/.test(ex.txt) ? "cifra " : "letra ") + ex.txt + ".");
      else if (pct > 0.3) ctx.parcial("¡Vas bien! Sigue por la línea de puntos.");
    };
    cv.addEventListener("pointerdown", (e) => { e.preventDefault(); cv.setPointerCapture(e.pointerId); actual = [punto(e)]; trazos.push(actual); cubrir(actual[0]); dibujar(); });
    cv.addEventListener("pointermove", (e) => { if (!actual) return; e.preventDefault(); const p = punto(e); actual.push(p); cubrir(p); dibujar(); });
    const fin = () => { if (actual) { actual = null; revisar(); } };
    cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
    dibujar();
    ctx.cuerpo.append(el("div", { class: "trazo-caja" }, cv),
      el("div", { class: "fila-btns" },
        btn("🧽 Borrar", () => { trazos = []; cubiertos.clear(); dibujar(); }, "btn sec"),
        btn("✔ Terminé", () => { const pct = objetivo.length ? cubiertos.size / objetivo.length : 0; if (pct >= 0.7) revisar(); else ctx.intento("Sigue toda la línea de puntos con tu dedo."); }, "btn")));
    ctx.pistaFn = () => A.Sol.decir("Pasa tu dedo encima de la línea de puntos, sin levantarlo mucho.", "point");
  };

  /* ---- SOPA DE LETRAS fácil ---- */
  A.TIPOS.sopa = function (ex, ctx) {
    const tam = ex.tam || [0, 5, 6, 7][ctx.nivel];
    const dirs = ctx.nivel === 1 ? [[0, 1]] : [[0, 1], [1, 0]];
    const palabras = ex.palabras.map((p) => A.norm(p.t).toUpperCase().replace(/\s/g, "")).filter((p) => p.length <= tam);
    let grid, ubic;
    for (let intento = 0; intento < 60; intento++) {
      grid = Array.from({ length: tam }, () => Array(tam).fill(""));
      ubic = [];
      let ok = true;
      for (const w of palabras) {
        let puesta = false;
        for (let k = 0; k < 80 && !puesta; k++) {
          const [dy, dx] = A.pick(dirs);
          const y0 = A.rnd(0, tam - 1 - dy * (w.length - 1)), x0 = A.rnd(0, tam - 1 - dx * (w.length - 1));
          const celdas = [...w].map((_, i) => [y0 + dy * i, x0 + dx * i]);
          if (celdas.every(([y, x], i) => !grid[y][x] || grid[y][x] === w[i])) {
            celdas.forEach(([y, x], i) => (grid[y][x] = w[i]));
            ubic.push({ w, celdas: celdas.map(([y, x]) => y * tam + x), hallada: false });
            puesta = true;
          }
        }
        if (!puesta) { ok = false; break; }
      }
      if (ok) break;
    }
    const relleno = "ABCDEFGHIJLMNOPRSTUV";
    const tabla = el("div", { class: "sopa", style: { gridTemplateColumns: `repeat(${tam},1fr)` }, role: "grid", "aria-label": "Sopa de letras" });
    const celdas = [];
    grid.flat().forEach((l, i) => {
      const b = btn(l || A.pick(relleno), () => tocar(i), "celda");
      celdas.push(b); tabla.append(b);
    });
    const lista = el("ul", { class: "sopa-lista" });
    ubic.forEach((u, k) => {
      const p = ex.palabras.find((x) => A.norm(x.t).toUpperCase().replace(/\s/g, "") === u.w);
      u.li = el("li", {}, p && p.img ? A.img(p.img, { cls: "mini-img", decorativa: true }) : null, el("span", {}, u.w));
      lista.append(u.li);
    });
    let sel = [];
    const pintar = () => celdas.forEach((c, i) => c.classList.toggle("sel", sel.includes(i)));
    function tocar(i) {
      if (ctx.resuelto) return;
      A.sfx.toque();
      if (sel.includes(i)) { sel = sel.filter((x) => x !== i); return pintar(); }
      const libres = ubic.filter((u) => !u.hallada);
      const prueba = [...sel, i];
      const cabe = libres.filter((u) => prueba.every((x) => u.celdas.includes(x)));
      sel = cabe.length ? prueba : libres.some((u) => u.celdas.includes(i)) ? [i] : [];
      if (!sel.length) A.Sol.burbuja("Esa letra no es parte de las palabras. Busca otra.", "animo");
      const hallada = libres.find((u) => u.celdas.length === sel.length && u.celdas.every((x) => sel.includes(x)));
      if (hallada) {
        hallada.hallada = true;
        hallada.celdas.forEach((x) => { celdas[x].classList.add("hallada"); celdas[x].setAttribute("aria-label", celdas[x].textContent + ", encontrada"); });
        hallada.li.classList.add("hallada");
        sel = [];
        A.voz.hablar(hallada.w.toLowerCase());
        if (ubic.every((u) => u.hallada)) ctx.correcto("Encontraste todas las palabras.");
        else ctx.parcial("¡Encontraste " + hallada.w + "!");
      }
      pintar();
    }
    ctx.cuerpo.append(el("p", { class: "ayuda-txt" }, ctx.nivel === 1 ? "Las palabras están de izquierda a derecha. Toca sus letras." : "Las palabras están de izquierda a derecha o de arriba hacia abajo. Toca sus letras."), el("div", { class: "sopa-caja" }, tabla, lista));
    ctx.pistaFn = () => {
      const u = ubic.find((x) => !x.hallada); if (!u) return;
      celdas[u.celdas[0]].classList.add("brilla"); setTimeout(() => celdas[u.celdas[0]].classList.remove("brilla"), 3500);
      A.Sol.decir("Busca " + u.w.toLowerCase() + ". Empieza en la letra que brilla.", "point");
    };
  };

  /* ---- CUENTO: leer por páginas y responder preguntas de esa historia ---- */
  A.TIPOS.cuento = function (ex, ctx) {
    let pag = 0, qi = 0;
    ctx.sinAutoLeer = true;
    const caja = el("div", { class: "cuento" });
    ctx.cuerpo.append(caja);
    const leerPagina = () => {
      const p = ex.paginas[pag];
      caja.replaceChildren(
        el("h2", { class: "cuento-titulo" }, ex.titulo),
        el("div", { class: "cuento-pag" },
          A.img(p.img, { cls: "cuento-img" }),
          el("div", { class: "cuento-txt" }, el("p", {}, p.t), btn("🔊 Escuchar", () => A.voz.hablar(p.t, { forzar: true }), "btn sec"))),
        el("div", { class: "fila-btns" },
          el("span", { class: "pagina-n" }, "Página " + (pag + 1) + " de " + ex.paginas.length),
          pag > 0 ? btn("⬅ Anterior", () => { pag--; leerPagina(); }, "btn sec") : null,
          pag < ex.paginas.length - 1
            ? btn("Siguiente página ➜", () => { pag++; leerPagina(); }, "btn")
            : btn("Responder preguntas ➜", () => { qi = 0; preguntar(); }, "btn")));
      A.voz.hablar(p.t);
    };
    const preguntar = () => {
      const q = ex.preguntas[qi];
      const sub = Object.assign({ tipo: "elegir", q: q.q, ops: q.ops.map((o, i) => (Array.isArray(o) ? { t: o[0], img: o[1], ok: i === (q.ok || 0) } : o)) }, {});
      const grid = el("div");
      caja.replaceChildren(
        el("h2", { class: "cuento-titulo" }, ex.titulo + " · Pregunta " + (qi + 1) + " de " + ex.preguntas.length),
        el("div", { class: "preg-fila" }, el("p", { class: "preg-texto" }, q.q), btn(el("span", { "aria-hidden": "true" }, "🔊"), () => A.voz.hablar(q.q, { forzar: true }), "btn-oir", { "aria-label": "Escuchar la pregunta" })),
        grid,
        el("div", { class: "fila-btns" }, btn("📖 Leer otra vez", () => { pag = 0; leerPagina(); }, "btn sec")));
      A.voz.hablar(q.q);
      const buenas = sub.ops.filter((o) => o.ok), malas = sub.ops.filter((o) => !o.ok);
      const ops = A.shuffle([buenas[0], ...A.sample(malas, Math.min(ctx.n, malas.length + 1) - 1)]);
      const g = el("div", { class: "opciones n" + ops.length + (ops.some((o) => o.img) ? " con-img" : " solo-texto") });
      ops.forEach((o) => {
        const b = btn(A.Motor.contenido(o), () => {
          if (ctx.resuelto || g.dataset.listo) return;
          if (o.ok) {
            b.classList.add("bien"); g.dataset.listo = "1";
            if (qi === ex.preguntas.length - 1) ctx.correcto("Comprendiste el cuento.");
            else {
              ctx.parcial("¡Correcto! " + (q.explica || ""));
              grid.append(el("div", { class: "fila-btns" }, btn("Siguiente pregunta ➜", () => { qi++; preguntar(); }, "btn late")));
            }
          } else { b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi"); ctx.intento(q.pista || "Puedes leer el cuento otra vez."); }
        }, "op", { "aria-label": o.t });
        if (o.ok) b.dataset.ok = "1";
        g.append(b);
      });
      grid.append(g);
      ctx.pistaFn = (k) => {
        if (k === 1) A.Sol.decir(q.pista || "Lee otra vez el cuento. La respuesta está ahí.", "point");
        else { const b = A.$("[data-ok]", g); if (b) { b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3500); } A.Sol.decir("Mira la respuesta que brilla.", "point"); }
      };
    };
    ctx.pistaFn = () => A.Sol.decir("Lee cada página con calma. Puedes tocar Escuchar.", "point");
    leerPagina();
  };
})();

/* ---- PEDIR NOMBRE: si el perfil no tiene nombre, se escribe aquí ---- */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  A.TIPOS.pedirNombre = function (ex, ctx) {
    const inp = el("input", { type: "text", class: "input-grande", maxlength: "24", autocomplete: "off", "aria-label": "Tu nombre" });
    const guardar = () => {
      const v = inp.value.trim();
      if (!v) return ctx.intento("Escribe tu nombre. Alguien puede ayudarte.");
      let p = A.perfil() || A.nuevoPerfil(v, "🌻");
      p.nombre = v.slice(0, 24); A.guardar();
      A.App && A.App.pintarPerfil && A.App.pintarPerfil();
      ctx.correcto("Hola, " + p.nombre + ". Ya guardé tu nombre.");
    };
    ctx.cuerpo.append(el("label", { class: "campo" }, el("span", {}, "Mi nombre es:"), inp),
      el("div", { class: "fila-btns" }, btn("✔ Guardar mi nombre", guardar, "btn")));
    setTimeout(() => inp.focus(), 300);
  };
})();
