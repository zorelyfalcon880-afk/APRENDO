/* =====================================================================
   APRENDO · tipos/dinero.js
   Tipos: pagar, vuelto, tienda, presupuesto, celupago (tipo Yape),
   cajero (cajero automático). Todo el dinero va en céntimos.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  /** Imagen de una moneda o billete */
  A.dinero = (c, cls = "") => A.img(A.DINERO_IMG[c], { cls: (c >= 1000 ? "billete " : "moneda ") + cls });
  /** Fila de dinero (para mostrar lo que alguien paga) */
  A.filaDinero = (lista) => el("div", { class: "fila-dinero" }, lista.map((c) => A.dinero(c)));

  /**
   * Zona para pagar arrastrando monedas y billetes.
   * cfg: {meta, permitidas, mostrarTotal, etiqueta, boton, vacioOk, onOk, onMal, ctx}
   */
  A.zonaPago = function (cfg) {
    let puestos = [];
    const suma = () => puestos.reduce((s, x) => s + x, 0);
    const total = el("p", { class: "pago-total", "aria-live": "polite" });
    const mostrador = el("div", { class: "mostrador", "data-zone": "1", tabindex: "0", role: "button", "aria-label": cfg.etiqueta || "Mostrador" },
      el("span", { class: "mostrador-txt" }, cfg.etiqueta || "Pon aquí el dinero"));
    const dentro = el("div", { class: "mostrador-dentro" });
    mostrador.append(dentro);
    const pintar = () => {
      dentro.replaceChildren();
      puestos.forEach((c, i) => dentro.append(btn(A.dinero(c), () => { puestos.splice(i, 1); A.sfx.toque(); pintar(); }, "pieza puesta", { "aria-label": "Quitar " + A.solesVoz(c) })));
      total.textContent = cfg.mostrarTotal ? "Pusiste: " + A.soles(suma()) : puestos.length ? "Toca una moneda o billete del mostrador para quitarlo." : "";
    };
    const billetera = el("div", { class: "billetera", "aria-label": "Tu dinero" });
    cfg.permitidas.forEach((c) => billetera.append(btn(A.dinero(c), null, "pieza", { "data-item": "1", "data-c": c, "aria-label": A.solesVoz(c) })));
    const raiz = el("div", { class: "zona-pago" }, mostrador, total, el("p", { class: "ayuda-txt" }, cfg.ayuda || "Arrastra o toca el dinero para ponerlo en el mostrador."), billetera,
      el("div", { class: "fila-btns" },
        btn("🧹 Quitar todo", () => { puestos = []; pintar(); }, "btn sec"),
        btn(cfg.boton || "✔ Pagar", () => {
          if (cfg.ctx.resuelto) return;
          const s = suma();
          if (s === cfg.meta && (s > 0 || cfg.vacioOk)) cfg.onOk(s);
          else if (s < cfg.meta) cfg.ctx.intento(s === 0 ? "Todavía no pusiste dinero." : "Falta dinero. Pusiste " + A.soles(s) + ".");
          else cfg.ctx.intento("Pusiste de más: " + A.soles(s) + ". Quita algo.");
        }, "btn")));
    // tocar o arrastrar desde la billetera hasta el mostrador
    const poner = (b) => { if (cfg.ctx.resuelto) return; puestos.push(Number(b.dataset.c)); pintar(); };
    A.dnd(raiz, { item: ".billetera [data-item]", zone: ".mostrador", onTap: poner, onDrop: poner });
    pintar();
    return { raiz, suma, poner: (lista) => { puestos = [...lista]; pintar(); } };
  };

  /* ---- PAGAR justo ---- */
  A.TIPOS.pagar = function (ex, ctx) {
    const z = A.zonaPago({
      ctx, meta: ex.precio, permitidas: ex.permitidas, mostrarTotal: ctx.nivel < 3,
      etiqueta: "Mostrador: pon aquí " + A.soles(ex.precio),
      onOk: () => ctx.correcto("Pagaste " + A.soles(ex.precio) + " justo.")
    });
    ctx.cuerpo.append(z.raiz);
    ctx.pistaFn = (k) => {
      const d = A.descomponer(ex.precio, ex.permitidas);
      if (k === 1) A.Sol.decir("Tienes que juntar " + A.solesVoz(ex.precio) + ". Empieza por el dinero más grande que quepa.", "point");
      else A.Sol.decir("Puedes usar: " + d.map(A.solesVoz).join(", ") + ".", "point");
    };
  };

  /* ---- VUELTO: tú eres el cajero ---- */
  A.TIPOS.vuelto = function (ex, ctx) {
    const pago = ex.pago.reduce((s, x) => s + x, 0), vuelto = pago - ex.precio;
    const resumen = el("div", { class: "vuelto-resumen" },
      el("div", { class: "vuelto-dato" }, el("span", {}, "El producto cuesta"), el("strong", {}, A.soles(ex.precio))),
      el("div", { class: "vuelto-dato" }, el("span", {}, "El cliente te paga con"), A.filaDinero(ex.pago), el("strong", {}, A.soles(pago))),
      ctx.nivel === 1 ? el("div", { class: "vuelto-dato cuenta" }, el("span", {}, "Vuelto = lo que paga − el precio"), el("strong", {}, A.soles(pago) + " − " + A.soles(ex.precio) + " = ?")) : null);
    const z = A.zonaPago({
      ctx, meta: vuelto, permitidas: ex.permitidas, mostrarTotal: ctx.nivel < 3, vacioOk: true,
      etiqueta: "Bandeja del vuelto", boton: vuelto === 0 && ctx.nivel === 1 ? "✔ Listo" : "✔ Dar vuelto",
      ayuda: "Saca el vuelto de la caja. Si el cliente pagó justo, no pongas nada y toca Dar vuelto.",
      onOk: () => ctx.correcto(vuelto ? "El vuelto es " + A.soles(vuelto) + "." : "El cliente pagó justo. No hay vuelto.")
    });
    ctx.cuerpo.append(resumen, z.raiz);
    ctx.pistaFn = (k) => {
      if (k === 1) A.Sol.decir("Resta: " + A.solesVoz(pago) + " menos " + A.solesVoz(ex.precio) + ".", "point");
      else A.Sol.decir(vuelto ? "El vuelto es " + A.solesVoz(vuelto) + ". Puedes dar: " + A.descomponer(vuelto, ex.permitidas).map(A.solesVoz).join(", ") + "." : "No hay vuelto. Toca Dar vuelto sin poner dinero.", "point");
    };
  };

  /* ---- TIENDA: bodega o mercado con lista de compras ---- */
  A.TIPOS.tienda = function (ex, ctx) {
    const lista = ex.lista.map((id) => ex.estante.find((p) => p.id === id));
    const tengo = new Set();
    const ul = el("ul", { class: "lista-compras", "aria-label": "Mi lista de compras" });
    lista.forEach((p) => ul.append(el("li", { "data-id": p.id }, A.img(p.img, { cls: "mini-img", decorativa: true }), el("span", {}, p.t))));
    const canasta = el("div", { class: "canasta", "aria-live": "polite" }, el("strong", {}, "🧺 Mi canasta: "), el("span", { class: "canasta-items" }, "vacía"));
    const estante = el("div", { class: "estante" });
    ex.estante.forEach((p) => {
      const b = btn([A.img(p.img, { cls: "op-img", decorativa: true }), el("span", { class: "op-t" }, p.t), el("span", { class: "precio" }, A.soles(p.precio))], () => {
        if (ctx.resuelto || fase !== 1) return;
        if (!ex.lista.includes(p.id)) { b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi"); return ctx.intento(p.t + " no está en tu lista."); }
        if (tengo.has(p.id)) return ctx.parcial("Ya tienes " + p.t + " en la canasta.");
        tengo.add(p.id); b.classList.add("bien"); delete b.dataset.ok;
        A.$(`li[data-id="${p.id}"]`, ul).classList.add("hecho");
        A.$(".canasta-items", canasta).textContent = [...tengo].map((id) => ex.estante.find((x) => x.id === id).t).join(", ");
        if (tengo.size === lista.length) cobrar();
        else ctx.parcial("Pusiste " + p.t + " en la canasta.");
      }, "op producto", { "aria-label": p.t + ", " + A.solesVoz(p.precio) });
      if (ex.lista.includes(p.id)) b.dataset.ok = "1";
      estante.append(b);
    });
    let fase = 1;
    const zona2 = el("div", { class: "tienda-pago" });
    ctx.cuerpo.append(el("div", { class: "tienda" }, el("div", { class: "tienda-lado" }, el("h2", {}, "Mi lista"), ul, canasta), el("div", {}, el("h2", {}, ex.lugar === "mercado" ? "Puesto del mercado" : "Estante de la bodega"), estante)), zona2);
    const total = lista.reduce((s, p) => s + p.precio, 0);
    function cobrar() {
      fase = 2;
      ctx.parcial("Ya tienes todo. Ahora vamos a pagar.");
      const pagar = () => {
        const z = A.zonaPago({ ctx, meta: total, permitidas: ex.permitidas, mostrarTotal: ctx.nivel < 3, etiqueta: "Paga " + A.soles(total), onOk: () => ctx.correcto("Compraste todo y pagaste " + A.soles(total) + ".") });
        zona2.replaceChildren(el("h2", {}, "Pagar en la caja: " + A.soles(total)), z.raiz);
        zona2.scrollIntoView({ behavior: A.ajustes().anim ? "smooth" : "auto", block: "start" });
      };
      if (ctx.nivel === 1) return pagar();
      // nivel 2 y 3: primero calcular el total
      const ops = A.shuffle([total, total + A.pick([100, 200, 50]), Math.max(50, total - A.pick([100, 50, 200]))].filter((v, i, a) => a.indexOf(v) === i)).slice(0, 3);
      if (!ops.includes(total)) ops[0] = total;
      zona2.replaceChildren(el("h2", {}, "¿Cuánto vas a pagar en total?"),
        el("p", {}, lista.map((p) => p.t + " " + A.soles(p.precio)).join(" + ")),
        el("div", { class: "opciones solo-texto n" + ops.length }, A.shuffle(ops).map((v) => {
          const b = btn(A.soles(v), () => { if (v === total) pagar(); else { b.classList.add("casi"); ctx.intento("Suma otra vez los precios."); } }, "op");
          if (v === total) b.dataset.ok = "1";
          return b;
        })));
      zona2.scrollIntoView({ behavior: A.ajustes().anim ? "smooth" : "auto", block: "start" });
    }
  };

  /* ---- PRESUPUESTO SEMANAL ---- */
  A.TIPOS.presupuesto = function (ex, ctx) {
    const vals = ex.cats.map(() => 0), paso = ex.paso || 100;
    const resta = () => ex.monto - vals.reduce((s, v) => s + v, 0);
    const queda = el("p", { class: "queda", "aria-live": "polite" });
    const filas = el("div", { class: "presu" });
    const pintar = () => {
      queda.textContent = "Te queda por repartir: " + A.soles(resta());
      queda.classList.toggle("cero", resta() === 0);
      ex.cats.forEach((c, i) => { A.$(`[data-v="${i}"]`, filas).textContent = A.soles(vals[i]); });
    };
    ex.cats.forEach((c, i) => {
      filas.append(el("div", { class: "presu-fila" },
        A.img(c.img, { cls: "mini-img", decorativa: true }),
        el("div", { class: "presu-txt" }, el("strong", {}, c.t), c.min ? el("small", {}, "Necesitas al menos " + A.soles(c.min)) : el("small", {}, "Lo que tú quieras")),
        btn("−", () => { if (vals[i] >= paso) { vals[i] -= paso; A.sfx.toque(); pintar(); } }, "btn-mm", { "aria-label": "Quitar " + A.solesVoz(paso) + " de " + c.t }),
        el("span", { class: "presu-v", "data-v": i, "aria-live": "polite" }),
        btn("+", () => { if (resta() >= paso) { vals[i] += paso; A.sfx.toque(); pintar(); } else ctx.parcial("Ya repartiste todo el dinero."); }, "btn-mm", { "aria-label": "Poner " + A.solesVoz(paso) + " en " + c.t })));
    });
    ctx.cuerpo.append(el("p", { class: "presu-monto" }, "💰 Tienes " + A.soles(ex.monto) + " para la semana"), queda, filas,
      el("div", { class: "fila-btns" }, btn("✔ Listo", () => {
        if (ctx.resuelto) return;
        const falta = ex.cats.findIndex((c, i) => vals[i] < (c.min || 0));
        if (falta >= 0) return ctx.intento("Para " + ex.cats[falta].t.toLowerCase() + " necesitas al menos " + A.soles(ex.cats[falta].min) + ".");
        if (resta() > 0) return ctx.intento("Todavía te quedan " + A.soles(resta()) + ". Ponlos en ahorro o en otra cosa.");
        ctx.correcto("Repartiste tu dinero de la semana.");
      }, "btn")));
    pintar();
    ctx.pistaFn = () => A.Sol.decir("Primero pon lo que necesitas sí o sí: " + ex.cats.filter((c) => c.min).map((c) => c.t + " " + A.solesVoz(c.min)).join(", ") + ". Lo que sobra va al ahorro o a gustos.", "point");
  };

  /* ---- Teclado numérico reutilizable ---- */
  A.tecladoNum = function (onTecla, conPunto) {
    const t = el("div", { class: "teclado-num" });
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", conPunto ? "." : "", "0", "⌫"].forEach((k) =>
      t.append(k ? btn(k, () => { A.sfx.toque(); onTecla(k); }, "tecla", { "aria-label": k === "⌫" ? "Borrar" : k === "." ? "punto" : k }) : el("span")));
    return t;
  };

  /* ---- PAGO CON CELULAR (práctica tipo Yape) ---- */
  A.TIPOS.celupago = function (ex, ctx) {
    const contactos = A.shuffle([ex.contacto, ...A.sample(["Rosa Huamán", "Luis Paredes", "Carmen Torres", "Jorge Quispe", "Ana Mendoza", "Pedro Rojas", "Lucía Chávez"].filter((n) => n !== ex.contacto), 3)]);
    const tel = el("div", { class: "telefono", role: "group", "aria-label": "Celular de práctica" });
    ctx.cuerpo.append(el("p", { class: "aviso-practica" }, "Esto es una práctica. No se envía dinero de verdad."), tel);
    const pantalla = (titulo, ...hijos) => tel.replaceChildren(el("div", { class: "tel-barra" }, "MiPago · práctica"), el("div", { class: "tel-pant" }, el("h2", {}, titulo), ...hijos));
    const mal = (t) => ctx.intento(t);
    const paso1 = () => pantalla("¿Qué quieres hacer?",
      btn("💸 Pagar a un contacto", paso2, "btn tel-op", { "data-ok": "1" }),
      btn("📄 Ver mis movimientos", () => mal("Ahí solo ves tus pagos anteriores. Busca Pagar a un contacto."), "btn tel-op sec"),
      btn("📶 Recargar celular", () => mal("Eso es para recargar saldo. Busca Pagar a un contacto."), "btn tel-op sec"));
    const paso2 = () => { ctx.parcial("Ahora elige a " + ex.contacto + "."); pantalla("¿A quién le pagas?", ...contactos.map((c) => btn(["👤 ", c], () => (c === ex.contacto ? paso3() : mal("Tienes que pagarle a " + ex.contacto + ".")), "btn tel-op sec", c === ex.contacto ? { "data-ok": "1" } : {}))); };
    let monto = "";
    const paso3 = () => {
      ctx.parcial("Escribe el monto: " + A.soles(ex.monto) + ".");
      monto = "";
      const vis = el("div", { class: "tel-monto", "aria-live": "polite" }, "S/ 0");
      pantalla("¿Cuánto le pagas a " + ex.contacto + "?", vis,
        A.tecladoNum((k) => { if (k === "⌫") monto = monto.slice(0, -1); else if (monto.length < 6 && !(k === "." && monto.includes("."))) monto += k; vis.textContent = "S/ " + (monto || "0"); }, true),
        btn("Continuar ➜", () => {
          const c = Math.round(parseFloat(monto || "0") * 100);
          if (c === ex.monto) paso4(); else mal("El monto debe ser " + A.soles(ex.monto) + ". Borra y escribe otra vez.");
        }, "btn"));
    };
    const paso4 = () => { ctx.parcial("Revisa bien antes de confirmar."); pantalla("Revisa antes de confirmar",
      el("p", { class: "tel-resumen" }, "Vas a pagar ", el("strong", {}, A.soles(ex.monto)), " a ", el("strong", {}, ex.contacto), ex.motivo ? " por " + ex.motivo : "", "."),
      btn("✔ Confirmar pago", fin, "btn tel-op", { "data-ok": "1" }),
      btn("✖ Cancelar", () => mal("Si los datos están bien, toca Confirmar."), "btn tel-op sec")); };
    const fin = () => {
      pantalla("¡Pago enviado!", el("p", { class: "tel-resumen" }, "✅ Pagaste " + A.soles(ex.monto) + " a " + ex.contacto + "."),
        el("p", {}, "Consejo: nunca compartas tu clave ni el código que llega por mensaje."));
      ctx.correcto("Hiciste el pago paso a paso.");
    };
    paso1();
  };

  /* ---- CAJERO AUTOMÁTICO (práctica) ---- */
  A.TIPOS.cajero = function (ex, ctx) {
    const cj = el("div", { class: "cajero", role: "group", "aria-label": "Cajero automático de práctica" });
    ctx.cuerpo.append(el("p", { class: "aviso-practica" }, "Esto es una práctica. En la vida real, tapa el teclado y no aceptes ayuda de extraños."), cj);
    const pant = (t, ...h) => cj.replaceChildren(el("div", { class: "cajero-pant" }, el("h2", {}, t), ...h));
    const mal = (t) => ctx.intento(t);
    const p1 = () => pant("Bienvenido. Inserta tu tarjeta.", btn([A.img("tarjeta", { cls: "op-img", decorativa: true }), " Meter la tarjeta"], p2, "btn tel-op", { "data-ok": "1" }));
    let clave = "";
    const p2 = () => {
      ctx.parcial("Ahora escribe tu clave de práctica: 1 2 3 4.");
      clave = "";
      const vis = el("div", { class: "tel-monto", "aria-live": "polite" }, "_ _ _ _");
      pant("Escribe tu clave", el("p", {}, "Tu clave de práctica es 1234. 🤫 Tapa el teclado con tu otra mano."), vis,
        A.tecladoNum((k) => { if (k === "⌫") clave = clave.slice(0, -1); else if (clave.length < 4) clave += k; vis.textContent = ("•".repeat(clave.length) + "_".repeat(4 - clave.length)).split("").join(" "); }),
        btn("Aceptar ➜", () => (clave === "1234" ? p3() : mal("La clave de práctica es 1 2 3 4.")), "btn"));
    };
    const p3 = () => pant("¿Qué operación deseas?",
      btn("💵 Retiro", () => (ex.tarea === "retiro" ? p4() : mal("Hoy quieres ver tu saldo. Busca Consulta de saldo.")), "btn tel-op" + (ex.tarea === "retiro" ? "" : " sec"), ex.tarea === "retiro" ? { "data-ok": "1" } : {}),
      btn("📊 Consulta de saldo", () => (ex.tarea === "saldo" ? p4s() : mal("Hoy quieres sacar dinero. Busca Retiro.")), "btn tel-op" + (ex.tarea === "saldo" ? "" : " sec"), ex.tarea === "saldo" ? { "data-ok": "1" } : {}),
      btn("📥 Depósito", () => mal("Depósito es para poner dinero. Hoy no lo necesitas."), "btn tel-op sec"));
    const p4 = () => { ctx.parcial("Elige " + A.soles(ex.monto) + "."); pant("¿Cuánto quieres retirar?", ...[2000, 5000, 10000, 20000].map((c) => btn(A.soles(c), () => (c === ex.monto ? p5() : mal("Quieres retirar " + A.soles(ex.monto) + ".")), "btn tel-op sec", c === ex.monto ? { "data-ok": "1" } : {}))); };
    const p5 = () => pant("Retira tu tarjeta primero", btn([A.img("tarjeta", { cls: "op-img", decorativa: true }), " Sacar mi tarjeta"], p6, "btn tel-op", { "data-ok": "1" }));
    const p6 = () => pant("Retira tu dinero", btn([A.filaDinero(A.descomponer(ex.monto, [10000, 5000, 2000])), " Tomar el dinero"], () => {
      pant("¡Listo!", el("p", {}, "✅ Retiraste " + A.soles(ex.monto) + ". Guarda el dinero antes de salir del cajero."));
      ctx.correcto("Usaste el cajero con cuidado.");
    }, "btn tel-op", { "data-ok": "1" }));
    const p4s = () => {
      const saldo = ex.saldo;
      const ops = A.shuffle([saldo, saldo + 5000, Math.max(1000, saldo - 3000)]);
      pant("Tu saldo es " + A.soles(saldo),
        el("p", {}, "Mira bien el número."),
        btn([A.img("tarjeta", { cls: "op-img", decorativa: true }), " Sacar mi tarjeta"], () => {
          pant("¿Cuánto dinero tienes en tu cuenta?", ...ops.map((v) => btn(A.soles(v), () => {
            if (v === saldo) { pant("¡Muy bien!", el("p", {}, "✅ Tienes " + A.soles(saldo) + " en tu cuenta.")); ctx.correcto("Consultaste tu saldo."); }
            else mal("Recuerda el número de la pantalla anterior.");
          }, "btn tel-op sec", v === saldo ? { "data-ok": "1" } : {})));
        }, "btn tel-op", { "data-ok": "1" }));
    };
    ctx.pistaFn = () => { const b = A.$("[data-ok]", cj); if (b) { b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3500); } A.Sol.decir("Toca el botón que brilla.", "point"); };
    p1();
  };
})();
