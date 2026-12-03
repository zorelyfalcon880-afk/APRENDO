/* =====================================================================
   APRENDO · tipos/interactivos.js
   Juegos muy visuales y con poco texto:
   - mesa: poner la mesa arrastrando cada cosa a su lugar
   - cepillar: cepillar los dientes frotando con el dedo
   - rompecabezas: piezas que se arrastran y encajan en su lugar
   - cuerpo (modo "etiquetar"): llevar cada nombre a su parte del cuerpo
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  const sacudir = (e) => { e.classList.remove("casi"); void e.offsetWidth; e.classList.add("casi"); setTimeout(() => e.classList.remove("casi"), 600); };
  const brillar = (...els) => els.forEach((e) => { if (!e) return; e.classList.add("brilla"); setTimeout(() => e.classList.remove("brilla"), 3500); });

  /* ================= PONER LA MESA ================= */
  // Lugar de cada cosa en el mantel: [izquierda %, arriba %, ancho %]
  const LUGAR = {
    servilleta: [9, 56, 13], tenedor: [22, 56, 12], plato: [46, 56, 32], cuchillo: [70, 56, 12], cuchara: [83, 56, 12],
    vaso: [82, 14, 14], taza: [66, 15, 15], platito: [21, 15, 15]
  };
  const COSA = {
    plato: ["mesa_plato", "Plato", "El plato va en el centro."], tenedor: ["mesa_tenedor", "Tenedor", "El tenedor va a la izquierda del plato."],
    cuchillo: ["mesa_cuchillo", "Cuchillo", "El cuchillo va a la derecha del plato."], cuchara: ["mesa_cuchara", "Cuchara", "La cuchara va a la derecha, al lado del cuchillo."],
    vaso: ["mesa_vaso", "Vaso", "El vaso va arriba, a la derecha."], servilleta: ["mesa_servilleta", "Servilleta", "La servilleta va a la izquierda, junto al tenedor."],
    taza: ["mesa_taza", "Taza", "La taza va arriba, a la derecha."], platito: ["mesa_platito", "Platito del pan", "El platito del pan va arriba, a la izquierda."]
  };
  A.TIPOS.mesa = function (ex, ctx) {
    const pistas = ctx.nivel < 3; // en nivel difícil no se ven las siluetas
    const mantel = el("div", { class: "mantel" + (pistas ? "" : " sin-siluetas") });
    let faltan = ex.cosas.length;
    ex.cosas.forEach((k) => {
      const [x, y, w] = LUGAR[k];
      const alto = ["tenedor", "cuchillo", "cuchara", "servilleta"].includes(k);
      const hueco = el("div", { class: "lugar-mesa" + (alto ? " alto" : ""), "data-zone": "1", "data-k": k, tabindex: "0", role: "button", "aria-label": "Lugar para " + COSA[k][1], style: `left:${x}%;top:${y}%;width:${w}%` },
        pistas ? A.img(COSA[k][0], { cls: "silueta", decorativa: true }) : null);
      mantel.append(hueco);
    });
    const comida = el("div", { class: "comida", "aria-hidden": "true" }, ex.comida || "🍝");
    mantel.append(comida);
    const bandeja = el("div", { class: "bandeja" });
    A.shuffle([...ex.cosas, ...(ex.extras || [])]).forEach((k) => {
      const c = COSA[k] || [k, A.IMG[k] ? A.IMG[k].alt : k, ""];
      const b = btn(A.img(c[0], { cls: "cosa-img", decorativa: true }), null, "cosa", { "data-item": "1", "data-k": k, "aria-label": c[1] });
      bandeja.append(b);
    });
    ctx.cuerpo.append(el("div", { class: "mesa-juego" }, mantel, bandeja));
    A.dnd(ctx.cuerpo, {
      onDrop(it, z) {
        if (ctx.resuelto) return;
        const k = it.dataset.k;
        if (!COSA[k]) { sacudir(it); return ctx.intento("Eso no va en la mesa."); }
        if (z.dataset.k !== k || z.classList.contains("lleno")) { sacudir(it); return ctx.intento(COSA[k][2]); }
        z.classList.add("lleno"); z.replaceChildren(A.img(COSA[k][0], { cls: "puesta", alt: COSA[k][1] }));
        z.removeAttribute("data-zone"); it.remove();
        A.sfx.toque();
        faltan--;
        if (!faltan) { mantel.classList.add("lista"); ctx.correcto("¡La mesa está lista!"); }
        else ctx.parcial("¡Bien!");
      }
    });
    ctx.pistaFn = () => {
      const it = A.$$("[data-item]", bandeja).find((b) => COSA[b.dataset.k]);
      if (!it) return;
      brillar(it, A.$(`.lugar-mesa[data-k="${it.dataset.k}"]`, mantel));
      A.Sol.decir(COSA[it.dataset.k][2], "point");
    };
  };

  /* ================= CEPILLAR LOS DIENTES ================= */
  A.TIPOS.cepillar = function (ex, ctx) {
    const nMan = ex.manchas || [0, 4, 6, 8][ctx.nivel];
    const conPasta = ctx.nivel >= 2, conEnjuague = ctx.nivel >= 3;
    let pasta = !conPasta, limpio = false, frotando = false;
    const boca = el("div", { class: "boca-caja", role: "application", "aria-label": "Boca con dientes. Frota los dientes con el dedo para cepillarlos." });
    // Dientes: 6 arriba y 6 abajo
    let dientes = "";
    for (let i = 0; i < 6; i++) {
      dientes += `<rect x='${78 + i * 41}' y='62' width='37' height='52' rx='12' fill='#fffdf6' stroke='#d9d2c0' stroke-width='3'/>`;
      dientes += `<rect x='${78 + i * 41}' y='146' width='37' height='50' rx='12' fill='#fffdf6' stroke='#d9d2c0' stroke-width='3'/>`;
    }
    boca.innerHTML = `<svg viewBox='0 0 400 260' class='boca-svg' aria-hidden='true'>
      <ellipse cx='200' cy='130' rx='190' ry='122' fill='#e2586b'/><ellipse cx='200' cy='130' rx='160' ry='96' fill='#5b1a2a'/>
      <path d='M60 60 Q200 30 340 60 L340 92 Q200 76 60 92Z' fill='#f29bb0'/><path d='M60 200 Q200 230 340 200 L340 168 Q200 184 60 168Z' fill='#f29bb0'/>
      <ellipse cx='200' cy='150' rx='70' ry='22' fill='#e46a85'/>${dientes}</svg>`;
    const manchas = [];
    const usados = A.sample(A.rango(0, 11), nMan);
    usados.forEach((t) => {
      const fila = t % 2, col = Math.floor(t / 2);
      const x = (78 + col * 41 + 18 + A.rnd(-6, 6)) / 4, y = (fila ? 172 : 88) / 2.6 + A.rnd(-3, 3);
      const m = el("span", { class: "mancha", style: `left:${x}%;top:${y}%`, "aria-hidden": "true" }, "🦠");
      m._vida = 100; boca.append(m); manchas.push(m);
    });
    const cepillo = el("div", { class: "cepillo-mano", "aria-hidden": "true" }, el("span", { class: "cepillo-emoji" }, "🪥"), el("span", { class: "pasta-punto" }));
    boca.append(cepillo);
    const contador = el("div", { class: "contador-bichos", "aria-live": "polite" });
    const pintarCont = () => {
      const vivos = manchas.filter((m) => m._vida > 0).length;
      contador.replaceChildren(...Array.from({ length: nMan }, (_, i) => el("span", { class: i < vivos ? "bicho" : "bicho fuera" }, i < vivos ? "🦠" : "✨")));
      contador.setAttribute("aria-label", "Quedan " + vivos + " manchas");
      return vivos;
    };
    pintarCont();
    const herramientas = el("div", { class: "herramientas" });
    const bPasta = conPasta ? btn([el("span", { class: "h-ico" }, "🧴"), el("span", {}, "Pasta")], () => {
      if (pasta) return;
      pasta = true; cepillo.classList.add("con-pasta"); bPasta.classList.add("usada"); A.sfx.toque();
      ctx.parcial("¡Pasta lista! Ahora frota los dientes.");
    }, "herr", { "data-ok": "1" }) : null;
    const bAgua = conEnjuague ? btn([el("span", { class: "h-ico" }, "🥛"), el("span", {}, "Enjuagar")], () => {
      if (!limpio) return A.Sol.burbuja("Primero cepilla todos los dientes.", "animo");
      boca.classList.add("enjuague"); A.sfx.premio();
      setTimeout(() => ctx.correcto("¡Dientes limpios y brillantes!"), 700);
    }, "herr", { disabled: true }) : null;
    if (bPasta) herramientas.append(bPasta);
    if (bAgua) herramientas.append(bAgua);
    ctx.cuerpo.append(contador, boca, herramientas);
    const pos = (e) => { const r = boca.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r]; };
    let ultimo = null;
    boca.addEventListener("pointerdown", (e) => {
      if (ctx.resuelto) return;
      e.preventDefault();
      if (!pasta) { sacudir(bPasta); return A.Sol.burbuja("Primero pon pasta en el cepillo.", "point"); }
      frotando = true; boca.setPointerCapture(e.pointerId); boca.classList.add("frotando");
      const [x, y] = pos(e); ultimo = [x, y]; mover(x, y, 0);
    });
    boca.addEventListener("pointermove", (e) => {
      if (!frotando) return;
      e.preventDefault();
      const [x, y] = pos(e);
      const d = ultimo ? Math.hypot(x - ultimo[0], y - ultimo[1]) : 0;
      ultimo = [x, y]; mover(x, y, d);
    });
    const soltar = () => { frotando = false; boca.classList.remove("frotando"); };
    boca.addEventListener("pointerup", soltar);
    boca.addEventListener("pointercancel", soltar);
    function mover(x, y, d) {
      const r = boca.getBoundingClientRect();
      cepillo.style.left = x + "px"; cepillo.style.top = y + "px";
      const radio = r.width * 0.11;
      manchas.forEach((m) => {
        if (m._vida <= 0) return;
        const mx = (parseFloat(m.style.left) / 100) * r.width, my = (parseFloat(m.style.top) / 100) * r.height;
        if (Math.hypot(mx - x, my - y) < radio) {
          m._vida -= Math.min(25, d * 0.9 + 2);
          m.style.opacity = Math.max(0, m._vida / 100);
          m.style.transform = "translate(-50%,-50%) scale(" + (0.5 + m._vida / 200) + ")";
          if (m._vida <= 0) {
            m.textContent = "✨"; m.style.opacity = 1; m.classList.add("limpia"); A.sfx.toque();
            const vivos = pintarCont();
            if (!vivos) terminar();
          }
        }
      });
      if (Math.random() < 0.15 && d > 4) {
        const burbuja = el("span", { class: "espuma", style: `left:${x + A.rnd(-20, 20)}px;top:${y + A.rnd(-20, 20)}px`, "aria-hidden": "true" });
        boca.append(burbuja); setTimeout(() => burbuja.remove(), 900);
      }
    }
    function terminar() {
      limpio = true;
      if (bAgua) { bAgua.disabled = false; bAgua.dataset.ok = "1"; ctx.parcial("¡Muy limpio! Ahora enjuágate."); brillar(bAgua); }
      else ctx.correcto("¡Dientes limpios y brillantes!");
    }
    ctx.pistaFn = () => {
      if (!pasta) { brillar(bPasta); return A.Sol.decir("Primero toca la pasta.", "point"); }
      const m = manchas.find((x) => x._vida > 0);
      if (m) brillar(m);
      A.Sol.decir(m ? "Frota con tu dedo donde está el bichito." : "Toca el vaso para enjuagarte.", "point");
    };
  };

  /* ================= ROMPECABEZAS QUE ENCAJA ================= */
  A.TIPOS.rompecabezas = function (ex, ctx) {
    const n = ex.lado || [0, 2, 3, 4][ctx.nivel], N = n * n, uri = A.escenaURI(ex.escena);
    const fondo = (p) => { const x = p % n, y = Math.floor(p / n); return `background-image:url("${uri}");background-size:${n * 100}% ${n * 100}%;background-position:${n > 1 ? (x * 100) / (n - 1) : 0}% ${n > 1 ? (y * 100) / (n - 1) : 0}%`; };
    let faltan = N;
    const tablero = el("div", { class: "tablero" + (ctx.nivel < 3 ? " con-guia" : ""), style: `grid-template-columns:repeat(${n},1fr);--guia:url("${uri}")`, "aria-label": "Tablero del rompecabezas" });
    for (let p = 0; p < N; p++) tablero.append(el("div", { class: "casilla", "data-zone": "1", "data-p": p, tabindex: "0", role: "button", "aria-label": "Casilla " + (p + 1) }));
    const bandeja = el("div", { class: "bandeja-piezas", style: `--n:${n}` });
    A.shuffle(A.rango(0, N - 1)).forEach((p) => bandeja.append(btn("", null, "pieza-libre", { "data-item": "1", "data-p": p, style: fondo(p), "aria-label": "Pieza " + (p + 1) })));
    ctx.cuerpo.append(el("div", { class: "puzzle-juego" }, tablero, bandeja));
    A.dnd(ctx.cuerpo, {
      onDrop(it, z) {
        if (ctx.resuelto) return;
        if (it.dataset.p !== z.dataset.p) { sacudir(it); return ctx.intento("Esa pieza va en otro lugar."); }
        z.setAttribute("style", fondo(Number(z.dataset.p))); z.classList.add("puesta"); z.removeAttribute("data-zone");
        it.remove(); A.sfx.toque(); faltan--;
        if (!faltan) { tablero.classList.add("completo"); ctx.correcto("¡Armaste el rompecabezas!"); }
      }
    });
    ctx.pistaFn = () => {
      const it = A.$("[data-item]", bandeja); if (!it) return;
      brillar(it, A.$(`.casilla[data-p="${it.dataset.p}"]`, tablero));
      A.Sol.decir("Lleva la pieza que brilla a la casilla que brilla.", "point");
    };
  };

  /* ================= CUERPO: poner los nombres ================= */
  Object.assign(A.PARTES, {
    nariz: ["Nariz", 150, 68, "Con la nariz olemos y respiramos."], cuello: ["Cuello", 150, 103, "El cuello une la cabeza con el cuerpo."],
    hombros: ["Hombro", 108, 120, "El hombro une el brazo con el cuerpo."], codos: ["Codo", 85, 176, "El codo dobla el brazo."],
    munecas: ["Muñeca", 62, 232, "La muñeca une la mano con el brazo."], cadera: ["Cadera", 106, 236, "La cadera une las piernas con el cuerpo."],
    rodillas: ["Rodilla", 122, 350, "La rodilla dobla la pierna."], tobillos: ["Tobillo", 119, 436, "El tobillo une el pie con la pierna."]
  });
  const tocarOriginal = A.TIPOS.cuerpo;
  A.TIPOS.cuerpo = function (ex, ctx) {
    if (ex.modo !== "etiquetar") return tocarOriginal(ex, ctx);
    let faltan = ex.partes.length;
    const fig = el("div", { class: "cuerpo-fig" });
    fig.innerHTML = A.CUERPO_SVG;
    ex.partes.forEach((k, i) => {
      const [, x, y] = A.PARTES[k];
      fig.append(el("div", { class: "punto-cuerpo zona-etq", "data-zone": "1", "data-k": k, tabindex: "0", role: "button", "aria-label": "Punto " + (i + 1), style: `left:${(x / 300) * 100}%;top:${(y / 470) * 100}%` }, String(i + 1)));
    });
    const nombres = el("div", { class: "etiquetas" });
    A.shuffle(ex.partes).forEach((k) => nombres.append(btn(A.PARTES[k][0], null, "etiqueta-parte", { "data-item": "1", "data-k": k })));
    ctx.cuerpo.append(el("div", { class: "cuerpo-caja" }, fig, nombres));
    A.dnd(ctx.cuerpo, {
      onDrop(it, z) {
        if (ctx.resuelto) return;
        if (it.dataset.k !== z.dataset.k) { sacudir(it); return ctx.intento("Ese punto es otra parte."); }
        const [t, x, y] = A.PARTES[z.dataset.k];
        z.classList.add("bien"); z.textContent = "✓"; z.removeAttribute("data-zone");
        fig.append(el("span", { class: "nombre-puesto" + (x >= 150 ? " der" : ""), style: `left:${(x / 300) * 100}%;top:${(y / 470) * 100}%` }, t));
        it.remove(); A.sfx.toque(); faltan--;
        if (!faltan) ctx.correcto("Pusiste todos los nombres.");
      }
    });
    ctx.pistaFn = () => {
      const it = A.$("[data-item]", nombres); if (!it) return;
      brillar(it, A.$(`.zona-etq[data-k="${it.dataset.k}"]`, fig));
      A.Sol.decir(A.PARTES[it.dataset.k][3], "point");
    };
  };
})();
