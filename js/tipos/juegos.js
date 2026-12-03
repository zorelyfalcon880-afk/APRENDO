/* =====================================================================
   APRENDO · tipos/juegos.js
   Juegos clásicos: memoria, rompecabezas, colorear, laberinto,
   diferencias, simon (Simón dice), atrapar. Ninguno tiene vidas,
   puntos que se pierdan ni cronómetro.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  /* ---- MEMORIA ---- */
  A.TIPOS.memoria = function (ex, ctx) {
    const n = ex.cant || [0, 3, 6, 8][ctx.nivel];
    const pares = A.sample(ex.pares, Math.min(n, ex.pares.length));
    const cartas = A.shuffle([...pares, ...pares].map((p, i) => ({ p, i })));
    let abiertas = [], halladas = 0, bloqueo = false;
    const grid = el("div", { class: "memoria m" + cartas.length });
    cartas.forEach((c) => {
      const b = btn(el("span", { class: "dorso", "aria-hidden": "true" }, "❔"), () => {
        if (bloqueo || b.classList.contains("abierta") || ctx.resuelto) return;
        A.sfx.toque();
        b.classList.add("abierta"); b.replaceChildren(A.Motor.contenido(c.p)); b.setAttribute("aria-label", c.p.t);
        abiertas.push({ b, c });
        if (abiertas.length < 2) return;
        const [x, y] = abiertas; abiertas = [];
        if (x.c.p.t === y.c.p.t) {
          x.b.classList.add("bien"); y.b.classList.add("bien"); x.b.disabled = y.b.disabled = true;
          halladas++;
          if (halladas === pares.length) ctx.correcto("Encontraste todas las parejas.");
          else ctx.parcial("¡Pareja encontrada! " + c.p.t + ".");
        } else {
          bloqueo = true;
          const t = setTimeout(() => {
            [x.b, y.b].forEach((b2) => { b2.classList.remove("abierta"); b2.replaceChildren(el("span", { class: "dorso", "aria-hidden": "true" }, "❔")); b2.setAttribute("aria-label", "Carta tapada"); });
            bloqueo = false;
          }, 1300);
          ctx.alSalir(() => clearTimeout(t));
        }
      }, "carta", { "aria-label": "Carta tapada" });
      grid.append(b);
    });
    ctx.cuerpo.append(grid);
    ctx.pistaFn = () => {
      // muestra todas las cartas un momento
      const tapadas = A.$$(".carta:not(.abierta)", grid);
      tapadas.forEach((b, i) => { const c = cartas[A.$$(".carta", grid).indexOf(b)]; b.classList.add("vistazo"); b.replaceChildren(A.Motor.contenido(c.p)); });
      bloqueo = true;
      const t = setTimeout(() => { tapadas.forEach((b) => { b.classList.remove("vistazo"); if (!b.classList.contains("abierta")) b.replaceChildren(el("span", { class: "dorso", "aria-hidden": "true" }, "❔")); }); bloqueo = false; }, 2500);
      ctx.alSalir(() => clearTimeout(t));
      A.Sol.decir("Mira bien dónde está cada carta.", "point");
    };
  };

  /* ---- Escenas dibujadas (para rompecabezas y diferencias) ---- */
  A.ESCENAS = {
    casa: () => `<rect width='300' height='300' fill='#bfe3ff'/><circle cx='245' cy='55' r='32' fill='#ffd23f'/><rect y='210' width='300' height='90' fill='#7cc46a'/><rect x='70' y='130' width='130' height='100' fill='#f6c58a' stroke='#8a5a2b' stroke-width='4'/><polygon points='55,135 135,70 215,135' fill='#d1543f'/><rect x='118' y='170' width='34' height='60' fill='#8a5a2b'/><rect x='84' y='150' width='26' height='26' fill='#fff' stroke='#8a5a2b' stroke-width='3'/><rect x='162' y='150' width='26' height='26' fill='#fff' stroke='#8a5a2b' stroke-width='3'/><circle cx='250' cy='205' r='30' fill='#3f9a4b'/><rect x='244' y='215' width='12' height='40' fill='#7a4b25'/>`,
    mar: () => `<rect width='300' height='300' fill='#9fd8ff'/><circle cx='60' cy='60' r='30' fill='#ffd23f'/><rect y='170' width='300' height='130' fill='#2d8fd5'/><path d='M0 175 Q25 160 50 175 T100 175 T150 175 T200 175 T250 175 T300 175' stroke='#fff' stroke-width='5' fill='none'/><polygon points='110,200 220,200 200,235 130,235' fill='#a3542e'/><rect x='160' y='110' width='6' height='90' fill='#5b3a1d'/><polygon points='166,112 166,190 225,190' fill='#fff'/><text x='60' y='265' font-size='40'>🐟</text><text x='230' y='280' font-size='36'>🐠</text>`,
    llama: () => `<rect width='300' height='300' fill='#cfe9ff'/><polygon points='0,190 70,90 140,190' fill='#9aa7b4'/><polygon points='100,190 190,70 280,190' fill='#7d8b98'/><polygon points='168,100 190,70 212,100' fill='#fff'/><rect y='185' width='300' height='115' fill='#9bd07f'/><text x='150' y='275' font-size='110' text-anchor='middle'>🦙</text><text x='40' y='70' font-size='40'>☀️</text>`,
    ciudad: () => `<rect width='300' height='300' fill='#d7ecff'/><rect x='20' y='60' width='60' height='150' fill='#7f97ad'/><rect x='95' y='30' width='70' height='180' fill='#5f7d97'/><rect x='180' y='80' width='90' height='130' fill='#8fa7bd'/><rect y='210' width='300' height='90' fill='#4b5560'/><rect y='252' width='300' height='6' fill='#fff' stroke-dasharray='20 14' stroke='#fff'/><text x='150' y='250' font-size='70' text-anchor='middle'>🚌</text><text x='260' y='200' font-size='34'>🚦</text>`,
    girasol: () => `<rect width='300' height='300' fill='#fff7d6'/><rect x='145' y='140' width='10' height='150' fill='#3f9a4b'/><ellipse cx='120' cy='230' rx='30' ry='12' fill='#4caf50'/><ellipse cx='180' cy='210' rx='30' ry='12' fill='#4caf50'/>${Array.from({ length: 12 }, (_, i) => `<ellipse cx='150' cy='60' rx='18' ry='38' fill='#ffc400' transform='rotate(${i * 30} 150 110)'/>`).join("")}<circle cx='150' cy='110' r='40' fill='#7a4b25'/>`,
    selva: () => `<rect width='300' height='300' fill='#b8f0c0'/><circle cx='250' cy='50' r='30' fill='#ffe14d'/><rect y='220' width='300' height='80' fill='#5cb85c'/><rect x='30' y='80' width='18' height='160' fill='#8b5a2b'/><circle cx='40' cy='80' r='45' fill='#2e9d4f'/><rect x='230' y='110' width='16' height='130' fill='#8b5a2b'/><circle cx='238' cy='105' r='40' fill='#3fae5a'/><text x='150' y='215' font-size='90' text-anchor='middle'>🦁</text><text x='70' y='280' font-size='46'>🐒</text><text x='200' y='285' font-size='46'>🦜</text>`,
    cumple: () => `<rect width='300' height='300' fill='#ffe3f1'/><text x='40' y='70' font-size='50'>🎈</text><text x='210' y='80' font-size='50'>🎈</text><rect x='70' y='170' width='160' height='90' rx='14' fill='#ff8fb1' stroke='#c2185b' stroke-width='4'/><rect x='90' y='120' width='120' height='55' rx='12' fill='#ffd54f' stroke='#e0a800' stroke-width='4'/><rect x='146' y='82' width='8' height='40' fill='#4fc3f7'/><ellipse cx='150' cy='76' rx='9' ry='14' fill='#ff7043'/><text x='150' y='225' font-size='40' text-anchor='middle'>🎂</text><rect y='260' width='300' height='40' fill='#ce93d8'/>`,
    espacio: () => `<rect width='300' height='300' fill='#1a237e'/><circle cx='230' cy='70' r='40' fill='#ffca28'/><circle cx='60' cy='230' r='50' fill='#4fc3f7'/><circle cx='45' cy='215' r='12' fill='#81c784'/><text x='150' y='180' font-size='90' text-anchor='middle'>🚀</text><text x='60' y='70' font-size='30'>⭐</text><text x='250' y='250' font-size='30'>⭐</text><text x='160' y='60' font-size='22'>✨</text>`,
    granja: () => `<rect width='300' height='300' fill='#cdeaff'/><rect y='170' width='300' height='130' fill='#a6d785'/><rect x='30' y='90' width='110' height='90' fill='#c0392b'/><polygon points='20,95 85,45 150,95' fill='#8e2a1f'/><rect x='70' y='130' width='30' height='50' fill='#fff'/><text x='210' y='240' font-size='60'>🐮</text><text x='170' y='280' font-size='40'>🐓</text><text x='40' y='270' font-size='40'>🐑</text>`
  };
  A.escenaURI = (k) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300' width='300' height='300'>${A.ESCENAS[k]()}</svg>`);

  /* ---- ROMPECABEZAS 4, 9 o 16 piezas: tocar dos piezas para cambiarlas ---- */
  A.TIPOS.rompecabezas = function (ex, ctx) {
    const n = ex.lado || [0, 2, 3, 4][ctx.nivel], N = n * n, uri = A.escenaURI(ex.escena);
    let orden;
    do { orden = A.shuffle(A.rango(0, N - 1)); } while (orden.every((v, i) => v === i));
    let elegida = null;
    const tablero = el("div", { class: "puzzle", style: { gridTemplateColumns: `repeat(${n},1fr)` }, role: "grid", "aria-label": "Rompecabezas de " + N + " piezas" });
    const pintar = () => {
      tablero.replaceChildren();
      orden.forEach((pieza, pos) => {
        const x = pieza % n, y = Math.floor(pieza / n);
        const b = btn("", null, "pieza-pz" + (pieza === pos ? " en-su-lugar" : ""), {
          "data-item": "1", "data-zone": "1", "data-pos": pos, "aria-label": "Pieza " + (pieza + 1) + (pieza === pos ? ", en su lugar" : ""),
          style: `background-image:url("${uri}");background-size:${n * 100}% ${n * 100}%;background-position:${n > 1 ? (x * 100) / (n - 1) : 0}% ${n > 1 ? (y * 100) / (n - 1) : 0}%`
        });
        if (elegida === pos) b.classList.add("elegido");
        tablero.append(b);
      });
    };
    const cambiar = (a, b) => {
      [orden[a], orden[b]] = [orden[b], orden[a]];
      elegida = null; A.sfx.toque(); pintar();
      if (orden.every((v, i) => v === i)) ctx.correcto("Armaste el rompecabezas.");
    };
    pintar();
    ctx.cuerpo.append(el("div", { class: "puzzle-caja" }, tablero,
      el("div", { class: "modelo" }, el("p", {}, "Modelo"), el("img", { src: uri, alt: "Imagen completa del rompecabezas" }))),
      el("p", { class: "ayuda-txt" }, "Toca una pieza y luego otra para cambiarlas de lugar. También puedes arrastrarlas."));
    A.dnd(tablero, {
      onTap: (b) => { if (ctx.resuelto) return; const p = Number(b.dataset.pos); if (elegida === null) { elegida = p; pintar(); } else if (elegida === p) { elegida = null; pintar(); } else cambiar(elegida, p); },
      onDrop: (b, z) => { if (!ctx.resuelto && b !== z) cambiar(Number(b.dataset.pos), Number(z.dataset.pos)); }
    });
    ctx.pistaFn = () => {
      const pos = orden.findIndex((v, i) => v !== i);
      const donde = orden.indexOf(pos);
      [pos, donde].forEach((p) => { const b = tablero.children[p]; b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3500); });
      A.Sol.decir("Cambia las dos piezas que brillan.", "point");
    };
  };

  /* ---- COLOREAR ---- */
  A.DIBUJOS = {
    casa: `<polygon class='z' points='40,140 150,50 260,140'/><rect class='z' x='60' y='140' width='180' height='130'/><rect class='z' x='130' y='195' width='45' height='75'/><rect class='z' x='80' y='165' width='35' height='35'/><rect class='z' x='190' y='165' width='35' height='35'/><circle class='z' cx='255' cy='45' r='28'/><rect class='z' x='0' y='270' width='300' height='30'/>`,
    flor: `<circle class='z' cx='150' cy='60' r='32'/><circle class='z' cx='205' cy='100' r='32'/><circle class='z' cx='190' cy='160' r='32'/><circle class='z' cx='110' cy='160' r='32'/><circle class='z' cx='95' cy='100' r='32'/><circle class='z' cx='150' cy='112' r='30'/><rect class='z' x='143' y='190' width='14' height='100'/><ellipse class='z' cx='110' cy='245' rx='34' ry='14'/><ellipse class='z' cx='190' cy='225' rx='34' ry='14'/>`,
    pez: `<ellipse class='z' cx='140' cy='150' rx='95' ry='60'/><polygon class='z' points='230,150 290,95 290,205'/><polygon class='z' points='120,92 160,50 175,95'/><circle class='z' cx='85' cy='135' r='14'/><path class='z' d='M120 110 Q140 150 120 190 L135 190 Q155 150 135 110Z'/><path class='z' d='M160 105 Q180 150 160 195 L175 195 Q195 150 175 105Z'/>`,
    auto: `<rect class='z' x='30' y='140' width='240' height='70' rx='18'/><path class='z' d='M80 140 L110 90 L200 90 L230 140Z'/><rect class='z' x='118' y='100' width='38' height='34'/><rect class='z' x='162' y='100' width='38' height='34'/><circle class='z' cx='85' cy='215' r='28'/><circle class='z' cx='215' cy='215' r='28'/><rect class='z' x='0' y='243' width='300' height='57'/>`,
    mandala: (() => { let s = ""; [120, 90, 60, 30].forEach((r, k) => { for (let i = 0; i < 8; i++) { const a1 = (i * 45) * Math.PI / 180, a2 = ((i + 1) * 45) * Math.PI / 180, r2 = r - 30; s += `<path class='z' d='M${150 + r2 * Math.cos(a1)} ${150 + r2 * Math.sin(a1)} L${150 + r * Math.cos(a1)} ${150 + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${150 + r * Math.cos(a2)} ${150 + r * Math.sin(a2)} L${150 + r2 * Math.cos(a2)} ${150 + r2 * Math.sin(a2)} ${r2 > 0 ? `A${r2} ${r2} 0 0 0 ${150 + r2 * Math.cos(a1)} ${150 + r2 * Math.sin(a1)}` : ""}Z'/>`; } }); return s; })()
  };
  A.TIPOS.colorear = function (ex, ctx) {
    const colores = [["#e53935", "rojo"], ["#fb8c00", "naranja"], ["#fdd835", "amarillo"], ["#43a047", "verde"], ["#1e88e5", "azul"], ["#8e24aa", "morado"], ["#8d6e63", "marrón"], ["#f48fb1", "rosado"], ["#ffffff", "blanco"], ["#37474f", "gris oscuro"]];
    let actual = colores[A.rnd(0, 5)][0];
    const lienzo = el("div", { class: "colorear" });
    lienzo.innerHTML = `<svg viewBox='0 0 300 300' role='img' aria-label='Dibujo para colorear'>${A.DIBUJOS[ex.dibujo]}</svg>`;
    const zonas = A.$$(".z", lienzo);
    zonas.forEach((z, i) => {
      z.setAttribute("fill", "#ffffff"); z.setAttribute("stroke", "#222"); z.setAttribute("stroke-width", "3");
      z.setAttribute("tabindex", "0"); z.setAttribute("role", "button"); z.setAttribute("aria-label", "Parte " + (i + 1) + " del dibujo");
      const pintar = () => { z.setAttribute("fill", actual); z.dataset.pintada = "1"; A.sfx.toque(); revisar(false); };
      z.addEventListener("click", pintar);
      z.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pintar(); } });
    });
    const paleta = el("div", { class: "paleta", role: "radiogroup", "aria-label": "Colores" });
    colores.forEach(([c, nombre]) => {
      const b = btn("", () => { actual = c; A.$$(".color", paleta).forEach((x) => x.setAttribute("aria-checked", "false")); b.setAttribute("aria-checked", "true"); A.voz.hablar(nombre); }, "color", { role: "radio", "aria-checked": c === actual ? "true" : "false", "aria-label": nombre, style: "background:" + c });
      paleta.append(b);
    });
    const revisar = (final) => {
      if (ctx.resuelto) return;
      const hechas = zonas.filter((z) => z.dataset.pintada).length;
      if (hechas === zonas.length) ctx.correcto("¡Qué bonito dibujo!");
      else if (final) ctx.parcial("Te faltan " + (zonas.length - hechas) + " partes por pintar.");
    };
    ctx.cuerpo.append(el("div", { class: "colorear-caja" }, lienzo, el("div", {}, el("p", { class: "ayuda-txt" }, "Elige un color y toca una parte del dibujo."), paleta,
      el("div", { class: "fila-btns" }, btn("✔ Terminé", () => revisar(true), "btn"), btn("🧽 Borrar todo", () => zonas.forEach((z) => { z.setAttribute("fill", "#fff"); delete z.dataset.pintada; }), "btn sec")))));
    ctx.pistaFn = () => { const z = zonas.find((x) => !x.dataset.pintada); if (z) { z.classList.add("brilla"); setTimeout(() => z.classList.remove("brilla"), 3000); } A.Sol.decir("Pinta la parte que brilla.", "point"); };
  };

  /* ---- LABERINTO ---- */
  A.TIPOS.laberinto = function (ex, ctx) {
    const N = ex.tam || [0, 5, 7, 9][ctx.nivel];
    // paredes: cada celda tiene [arriba, derecha, abajo, izquierda]
    const muros = Array.from({ length: N * N }, () => [1, 1, 1, 1]);
    const visit = new Set([0]), pila = [0];
    const D = [[-1, 0, 0, 2], [0, 1, 1, 3], [1, 0, 2, 0], [0, -1, 3, 1]];
    while (pila.length) {
      const c = pila[pila.length - 1], y = Math.floor(c / N), x = c % N;
      const vec = D.map(([dy, dx, w, o]) => [(y + dy) * N + (x + dx), y + dy, x + dx, w, o]).filter(([n, yy, xx]) => yy >= 0 && yy < N && xx >= 0 && xx < N && !visit.has(n));
      if (!vec.length) { pila.pop(); continue; }
      const [n, , , w, o] = A.pick(vec);
      muros[c][w] = 0; muros[n][o] = 0; visit.add(n); pila.push(n);
    }
    let pos = 0;
    const meta = N * N - 1;
    const tab = el("div", { class: "laberinto", style: { gridTemplateColumns: `repeat(${N},1fr)` }, role: "grid", "aria-label": "Laberinto. Usa las flechas para moverte." });
    const celdas = muros.map((w, i) => {
      const c = el("div", { class: "lab-c", "data-i": i, style: { borderTopWidth: w[0] ? "4px" : "0", borderRightWidth: w[1] ? "4px" : "0", borderBottomWidth: w[2] ? "4px" : "0", borderLeftWidth: w[3] ? "4px" : "0" } });
      c.addEventListener("click", () => {
        const y = Math.floor(pos / N), x = pos % N, ty = Math.floor(i / N), tx = i % N;
        const k = D.findIndex(([dy, dx]) => y + dy === ty && x + dx === tx);
        if (k >= 0) mover(k);
      });
      tab.append(c); return c;
    });
    const avatar = (A.perfil() && A.perfil().avatar) || "🙂";
    const pintar = () => celdas.forEach((c, i) => { c.textContent = i === pos ? avatar : i === meta ? "🏠" : ""; c.classList.toggle("yo", i === pos); });
    function mover(k) {
      if (ctx.resuelto) return;
      if (muros[pos][D[k][2]]) { A.sfx.tono(220, 0.08, 0, 0.03); A.Sol.burbuja("Por ahí hay pared. Prueba otro camino.", "animo"); return; }
      pos = (Math.floor(pos / N) + D[k][0]) * N + (pos % N) + D[k][1];
      A.sfx.toque(); pintar();
      if (pos === meta) ctx.correcto("¡Llegaste a la casa!");
    }
    pintar();
    const flechas = el("div", { class: "flechas" },
      el("span"), btn("▲", () => mover(0), "flecha", { "aria-label": "Arriba" }), el("span"),
      btn("◀", () => mover(3), "flecha", { "aria-label": "Izquierda" }), btn("▼", () => mover(2), "flecha", { "aria-label": "Abajo" }), btn("▶", () => mover(1), "flecha", { "aria-label": "Derecha" }));
    const tecla = (e) => { const k = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (k != null && document.activeElement && (document.activeElement.closest(".flechas") || document.activeElement === document.body || document.activeElement.closest(".laberinto"))) { e.preventDefault(); mover(k); } };
    document.addEventListener("keydown", tecla);
    ctx.alSalir(() => document.removeEventListener("keydown", tecla));
    ctx.cuerpo.append(el("div", { class: "lab-caja" }, tab, flechas), el("p", { class: "ayuda-txt" }, "Lleva tu figura hasta la casa 🏠. Usa las flechas o toca la casilla de al lado."));
    ctx.pistaFn = () => {
      // camino más corto (búsqueda en anchura) para indicar la dirección
      const prev = { [pos]: null }, cola = [pos];
      while (cola.length) { const c = cola.shift(); if (c === meta) break; D.forEach(([dy, dx, w], k) => { if (muros[c][w]) return; const n = c + dy * N + dx; if (!(n in prev)) { prev[n] = c; cola.push(n); } }); }
      let c = meta; while (prev[c] !== pos && prev[c] != null) c = prev[c];
      const k = D.findIndex(([dy, dx]) => pos + dy * N + dx === c);
      A.Sol.decir("Muévete hacia " + ["arriba", "la derecha", "abajo", "la izquierda"][k] + ".", "point");
      const b = A.$$(".flecha", flechas)[[0, 3, 1, 2][k]]; if (b) { b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3000); }
    };
  };

  /* ---- ENCUENTRA LAS DIFERENCIAS ---- */
  A.TIPOS.diferencias = function (ex, ctx) {
    const k = ex.cant || [0, 3, 4, 5][ctx.nivel];
    const objetos = ex.objetos;
    const pos = A.shuffle([[50, 50], [150, 45], [250, 55], [45, 150], [150, 150], [255, 150], [55, 250], [150, 250], [250, 245]]);
    const izq = pos.slice(0, Math.min(9, k + 4)).map((p) => ({ p, e: A.pick(objetos) }));
    const cambios = A.sample(A.rango(0, izq.length - 1), k);
    const der = izq.map((o, i) => (cambios.includes(i) ? { p: o.p, e: Math.random() < 0.5 ? "" : A.pick(objetos.filter((x) => x !== o.e)), dif: true } : Object.assign({}, o)));
    const dibujo = (lista) => `<svg viewBox='0 0 300 300'><rect width='300' height='300' rx='14' fill='#fffdf5' stroke='#c9b98a' stroke-width='3'/>${lista.map((o) => (o.e ? `<text x='${o.p[0]}' y='${o.p[1]}' font-size='56' text-anchor='middle' dominant-baseline='central'>${o.e}</text>` : "")).join("")}</svg>`;
    const cajaI = el("div", { class: "dif-img" }); cajaI.innerHTML = dibujo(izq);
    const cajaD = el("div", { class: "dif-img" }); cajaD.innerHTML = dibujo(der);
    let halladas = 0;
    der.forEach((o, i) => {
      const b = btn("", () => {
        if (ctx.resuelto || b.classList.contains("hallada")) return;
        if (o.dif) {
          b.classList.add("hallada"); halladas++;
          const marca = el("span", { class: "dif-marca", style: { left: o.p[0] / 3 + "%", top: o.p[1] / 3 + "%" } });
          cajaI.append(marca);
          if (halladas === k) ctx.correcto("Encontraste las " + k + " diferencias.");
          else ctx.parcial("¡Encontraste una! Faltan " + (k - halladas) + ".");
        } else A.Sol.burbuja("Ahí es igual. Mira la otra imagen y compara.", "animo");
      }, "dif-toque", { style: `left:${o.p[0] / 3}%;top:${o.p[1] / 3}%`, "aria-label": o.e ? "Objeto " + (i + 1) : "Espacio " + (i + 1) });
      if (o.dif) b.dataset.ok = "1";
      cajaD.append(b);
    });
    ctx.cuerpo.append(el("p", { class: "ayuda-txt" }, "Busca las " + k + " cosas que cambiaron. Toca en la imagen de la derecha."), el("div", { class: "dif" }, cajaI, cajaD));
  };

  /* ---- SIMÓN DICE: repetir secuencias de colores y sonidos ---- */
  A.TIPOS.simon = function (ex, ctx) {
    const PADS = [["verde", "#2e9d4f", "●", 392], ["rojo", "#d84343", "▲", 330], ["amarillo", "#e6b800", "■", 262], ["azul", "#2f74c0", "★", 196]];
    const inicial = [0, 2, 3, 3][ctx.nivel], meta = [0, 4, 5, 6][ctx.nivel];
    let sec = Array.from({ length: inicial }, () => A.rnd(0, 3)), i = 0, mostrando = false;
    const timers = [];
    ctx.alSalir(() => timers.forEach(clearTimeout));
    const estado = el("p", { class: "simon-estado", "aria-live": "polite" });
    const pads = PADS.map(([n, c, s, f], k) => btn([el("span", { class: "simon-s", "aria-hidden": "true" }, s), el("span", {}, n)], () => tocar(k), "simon-pad", { style: "--c:" + c, "aria-label": n }));
    const brillar = (k) => { pads[k].classList.add("on"); A.sfx.tono(PADS[k][3], 0.35, 0, 0.07, "triangle"); timers.push(setTimeout(() => pads[k].classList.remove("on"), 420)); };
    const mostrar = () => {
      mostrando = true; i = 0;
      estado.textContent = "Mira y escucha… (" + sec.length + " colores)";
      sec.forEach((k, j) => timers.push(setTimeout(() => brillar(k), 700 + j * 750)));
      timers.push(setTimeout(() => { mostrando = false; estado.textContent = "Ahora tú. Toca los colores en el mismo orden."; }, 700 + sec.length * 750));
    };
    function tocar(k) {
      if (mostrando || ctx.resuelto) return;
      brillar(k);
      if (k !== sec[i]) { ctx.intento("Mira otra vez la secuencia."); timers.push(setTimeout(mostrar, 1200)); return; }
      i++;
      if (i === sec.length) {
        if (sec.length >= meta) return ctx.correcto("Repetiste " + sec.length + " colores seguidos.");
        ctx.parcial("¡Muy bien! Ahora uno más.");
        sec.push(A.rnd(0, 3));
        timers.push(setTimeout(mostrar, 1300));
      }
    }
    ctx.cuerpo.append(estado, el("div", { class: "simon" }, pads), el("div", { class: "fila-btns" }, btn("👀 Ver otra vez", () => !mostrando && mostrar(), "btn sec")));
    timers.push(setTimeout(mostrar, 900));
    ctx.pistaFn = () => A.Sol.decir("El siguiente color es " + PADS[sec[i]][0] + ".", "point");
  };

  /* ---- ATRAPAR objetos que caen (sin perder puntos ni vidas) ---- */
  A.TIPOS.atrapar = function (ex, ctx) {
    const meta = ex.meta || [0, 6, 8, 10][ctx.nivel];
    const conTrampa = ctx.nivel > 1 && ex.otros;
    const zona = el("div", { class: "atrapar", "aria-label": "Zona de juego" });
    const cont = el("p", { class: "atrapar-cont", "aria-live": "polite" });
    let atrapados = 0, vivos = [], raf = 0, ultimo = 0, pausa = false;
    const vel = [0, 35, 50, 65][ctx.nivel]; // píxeles por segundo: lento y sin prisa
    const animar = A.ajustes().anim;
    const pintarCont = () => { cont.textContent = "Atrapaste " + atrapados + " de " + meta; };
    const crear = (forzar) => {
      const bueno = forzar || !conTrampa || Math.random() < 0.65;
      const o = bueno ? A.pick(ex.objetivos) : A.pick(ex.otros);
      const b = btn(A.Motor.contenido({ img: o.img }), () => {
        if (ctx.resuelto) return;
        if (bueno) {
          atrapados++; pintarCont(); A.sfx.toque();
          b.classList.add("atrapado"); vivos = vivos.filter((v) => v.b !== b); setTimeout(() => b.remove(), 250);
          if (atrapados >= meta) ctx.correcto("Atrapaste " + meta + " " + ex.nombre + ".");
          else if (!animar) crear(true);
        } else { A.Sol.burbuja(o.t + " no es " + ex.nombreUno + ". Déjalo pasar.", "animo"); }
      }, "cae", { "aria-label": o.t });
      const x = A.rnd(5, 80);
      b.style.left = x + "%";
      const v = { b, y: animar ? -70 : A.rnd(10, 220) };
      b.style.top = v.y + "px";
      vivos.push(v); zona.append(b);
    };
    const paso = (t) => {
      if (!ultimo) ultimo = t;
      const dt = Math.min(0.05, (t - ultimo) / 1000); ultimo = t;
      if (!pausa) {
        const alto = zona.clientHeight;
        vivos.forEach((v) => { v.y += vel * dt; v.b.style.top = v.y + "px"; if (v.y > alto) { v.b.remove(); v.fuera = true; } });
        vivos = vivos.filter((v) => !v.fuera);
        if (vivos.length < 3 && Math.random() < 0.02) crear();
      }
      if (!ctx.resuelto) raf = requestAnimationFrame(paso);
    };
    pintarCont();
    ctx.cuerpo.append(cont, zona, el("div", { class: "fila-btns" }, btn("⏸ Pausa", (e) => { pausa = !pausa; e.currentTarget.textContent = pausa ? "▶ Seguir" : "⏸ Pausa"; }, "btn sec")));
    if (animar) { crear(); raf = requestAnimationFrame(paso); }
    else { crear(true); crear(true); if (conTrampa) crear(); }
    ctx.alSalir(() => cancelAnimationFrame(raf));
    ctx.pistaFn = () => A.Sol.decir("Toca " + ex.nombre + " cuando bajen. No hay apuro.", "point");
  };
})();
