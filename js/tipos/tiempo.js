/* =====================================================================
   APRENDO · tipos/tiempo.js
   Tipos: reloj (mover las agujas), calendario (tocar un día).
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  A.horaTexto = function (h, m) {
    const hh = h % 12 === 0 ? 12 : h % 12;
    const n = hh === 1 ? "la una" : "las " + hh;
    if (m === 0) return n + " en punto";
    if (m === 30) return n + " y media";
    if (m === 15) return n + " y cuarto";
    return n + " y " + m;
  };
  A.horaDigital = (h, m) => (h % 12 === 0 ? 12 : h % 12) + ":" + String(m).padStart(2, "0");

  /* ---- RELOJ: mover las agujas hasta la hora pedida ---- */
  A.TIPOS.reloj = function (ex, ctx) {
    const paso = ex.paso || [0, 60, 30, 5][ctx.nivel];
    let h = ((ex.h + A.rnd(2, 6)) % 12) || 12, m = 0;
    const caja = el("div", { class: "reloj-caja" });
    const dig = el("p", { class: "reloj-dig", "aria-live": "polite" });
    const pintar = () => {
      caja.innerHTML = A.relojSVG(h, m, 260);
      dig.textContent = ctx.nivel < 3 ? "Ahora marca: " + A.horaDigital(h, m) + " (" + A.horaTexto(h, m) + ")" : "";
    };
    pintar();
    // arrastrar agujas: cerca del centro mueve la hora, lejos mueve los minutos
    let mov = null;
    const angulo = (e) => {
      const r = caja.firstElementChild.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.hypot(x, y) / (r.width / 2) };
    };
    caja.addEventListener("pointerdown", (e) => { e.preventDefault(); const { d } = angulo(e); mov = paso === 60 || d < 0.55 ? "h" : "m"; caja.setPointerCapture(e.pointerId); mover(e); });
    caja.addEventListener("pointermove", (e) => { if (mov) { e.preventDefault(); mover(e); } });
    caja.addEventListener("pointerup", () => (mov = null));
    caja.addEventListener("pointercancel", () => (mov = null));
    function mover(e) {
      const { a } = angulo(e);
      if (mov === "h") { h = Math.round(a / 30) % 12 || 12; }
      else { m = (Math.round(a / 6 / paso) * paso) % 60; }
      pintar();
    }
    const sumar = (dh, dm) => { m += dm; if (m >= 60) { m -= 60; dh++; } if (m < 0) { m += 60; dh--; } h = ((h - 1 + dh + 12) % 12) + 1; A.sfx.toque(); pintar(); };
    ctx.cuerpo.append(
      el("div", { class: "reloj-mov" }, caja,
        el("div", { class: "reloj-btns" },
          el("p", {}, "Aguja corta (hora)"), el("div", { class: "fila-btns" }, btn("−1 hora", () => sumar(-1, 0), "btn sec"), btn("+1 hora", () => sumar(1, 0), "btn sec")),
          paso < 60 ? el("p", {}, "Aguja larga (minutos)") : null,
          paso < 60 ? el("div", { class: "fila-btns" }, btn("−" + paso + " min", () => sumar(0, -paso), "btn sec"), btn("+" + paso + " min", () => sumar(0, paso), "btn sec")) : null)),
      dig,
      el("div", { class: "fila-btns" }, btn("✔ Listo", () => {
        if (ctx.resuelto) return;
        if (h % 12 === ex.h % 12 && m === ex.m) ctx.correcto("El reloj marca " + A.horaTexto(ex.h, ex.m) + ".");
        else if (h % 12 !== ex.h % 12) ctx.intento("Mueve la aguja corta. Debe señalar el " + (ex.h % 12 || 12) + ".");
        else ctx.intento("Mueve la aguja larga. " + (ex.m === 0 ? "Debe señalar el 12." : ex.m === 30 ? "Debe señalar el 6." : "Debe señalar " + ex.m + " minutos."));
      }, "btn")));
    ctx.pistaFn = (k) => A.Sol.decir(k === 1 ? "La aguja corta marca la hora. La larga marca los minutos." : "La aguja corta va en el " + (ex.h % 12 || 12) + ". La larga va en el " + (ex.m === 0 ? 12 : ex.m / 5) + ".", "point");
  };

  /* ---- CALENDARIO: tocar el día pedido ---- */
  A.MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];
  A.DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  A.TIPOS.calendario = function (ex, ctx) {
    const primero = (new Date(ex.anio, ex.mes, 1).getDay() + 6) % 7; // lunes = 0
    const dias = new Date(ex.anio, ex.mes + 1, 0).getDate();
    const tabla = el("div", { class: "calendario", role: "grid", "aria-label": "Calendario de " + A.MESES[ex.mes] });
    A.DIAS.forEach((d) => tabla.append(el("div", { class: "cal-cab", "aria-hidden": "true" }, A.cap(d).slice(0, 3))));
    for (let i = 0; i < primero; i++) tabla.append(el("div", { class: "cal-vacio" }));
    for (let d = 1; d <= dias; d++) {
      const ds = A.DIAS[(primero + d - 1) % 7];
      const b = btn(String(d), () => {
        if (ctx.resuelto) return;
        if (d === ex.dia) { b.classList.add("bien"); ctx.correcto("Es el " + ds + " " + d + " de " + A.MESES[ex.mes] + "."); }
        else { b.classList.add("casi"); ctx.intento("Ese es el " + ds + " " + d + "."); }
      }, "cal-dia" + (d === ex.marcarHoy ? " hoy" : ""), { "aria-label": ds + " " + d });
      if (d === ex.dia) b.dataset.ok = "1";
      tabla.append(b);
    }
    ctx.cuerpo.append(el("h2", { class: "cal-mes" }, A.cap(A.MESES[ex.mes]) + " " + ex.anio), tabla);
  };
})();
