/* =====================================================================
   APRENDO · datos/dinero.js
   Bancos de DINERO Y COMPRAS con soles peruanos.
   Los precios están en céntimos: 350 = S/ 3.50.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, gen, el } = A;

  const MONEDAS = [10, 20, 50, 100, 200, 500], BILLETES = [1000, 2000, 5000, 10000, 20000];
  const INFO = {
    10: "Moneda dorada pequeña. Vale diez céntimos.", 20: "Moneda dorada. Vale veinte céntimos.", 50: "Moneda dorada más grande. Vale cincuenta céntimos.",
    100: "Moneda plateada. Vale un sol.", 200: "Moneda de dos colores: dorada afuera y plateada adentro. Vale dos soles.", 500: "Moneda grande de dos colores. Vale cinco soles.",
    1000: "Billete verde. Vale diez soles.", 2000: "Billete anaranjado. Vale veinte soles.", 5000: "Billete rojizo. Vale cincuenta soles.", 10000: "Billete azul. Vale cien soles.", 20000: "Billete morado. Vale doscientos soles."
  };
  const POR_NIVEL = { 1: [100, 200, 500, 1000, 2000], 2: [50, 100, 200, 500, 1000, 2000, 5000], 3: [...MONEDAS, ...BILLETES] };

  /* ---- Reconocer monedas y billetes ---- */
  A.BANCOS.reconocer = () => {
    const out = [
      { tipo: "explorar", q: "Toca cada moneda para conocerla.", items: MONEDAS.map((c) => ({ t: A.soles(c), vis: () => A.dinero(c), info: INFO[c] })), nv: [1, 2], clave: "em" },
      { tipo: "explorar", q: "Toca cada billete para conocerlo.", items: BILLETES.map((c) => ({ t: A.soles(c), vis: () => A.dinero(c), info: INFO[c] })), nv: [1, 2], clave: "eb" },
      { tipo: "clasificar", q: "¿Es moneda o billete?", cajas: [{ id: "m", t: "Monedas", img: "moneda_1" }, { id: "b", t: "Billetes", img: "billete_10" }], items: [...MONEDAS, ...BILLETES].map((c) => ({ t: A.soles(c), vis: () => A.dinero(c), b: c < 1000 ? "m" : "b" })), clave: "cl" }
    ];
    [1, 2, 3].forEach((nv) => POR_NIVEL[nv].forEach((c) => {
      const otros = A.sample(POR_NIVEL[nv].filter((x) => x !== c), 3);
      out.push(E("¿Cuánto vale?", A.soles(c), otros.map(A.soles), { vis: () => A.dinero(c, "grande"), pista: INFO[c], nv, clave: nv + "v" + c }));
      out.push(E("Toca " + (c < 1000 ? "la moneda" : "el billete") + " de " + A.soles(c), { vis: () => A.dinero(c), t: "" }, otros.map((o) => ({ vis: () => A.dinero(o), t: "" })),
        { voz: "Toca " + (c < 1000 ? "la moneda" : "el billete") + " de " + A.solesVoz(c), pista: INFO[c], nv, clave: nv + "t" + c }));
    }));
    return out;
  };

  /* ---- Contar dinero ---- */
  const juntar = (perm, max, min = 1) => {
    const n = A.rnd(min, 4), lista = [];
    for (let i = 0; i < n; i++) lista.push(A.pick(perm));
    lista.sort((a, b) => b - a);
    const s = lista.reduce((a, b) => a + b, 0);
    return s <= max ? lista : null;
  };
  const opsSoles = (s, paso) => {
    const set = new Set([s]);
    while (set.size < 3) { const v = s + A.pick([-2, -1, 1, 2]) * paso; if (v > 0) set.add(v); }
    const [ok, ...m] = [...set];
    return [A.soles(ok), m.map(A.soles)];
  };
  A.BANCOS.contar_dinero = () => [
    ...gen(15, () => { const l = juntar([100, 200, 500], 1000, 2); if (!l) return null; const s = l.reduce((a, b) => a + b, 0); const [ok, m] = opsSoles(s, 100); return E("¿Cuánto dinero hay?", ok, m, { vis: () => A.filaDinero(l), pista: "Suma de una en una: empieza por la más grande.", clave: "1" + l.join(), nv: 1 }); }),
    ...gen(20, () => { const l = juntar([100, 200, 500, 1000, 2000], 5000, 2); if (!l) return null; const s = l.reduce((a, b) => a + b, 0); const [ok, m] = opsSoles(s, 100); return E("¿Cuánto dinero hay?", ok, m, { vis: () => A.filaDinero(l), pista: "Primero los billetes, luego las monedas.", clave: "2" + l.join(), nv: 2 }); }),
    ...gen(20, () => { const l = juntar([10, 20, 50, 100, 200, 500, 1000], 3000, 3); if (!l) return null; const s = l.reduce((a, b) => a + b, 0); const [ok, m] = opsSoles(s, 50); return E("¿Cuánto dinero hay?", ok, m, { vis: () => A.filaDinero(l), pista: "Junta los céntimos: 50 + 50 hacen 1 sol.", clave: "3" + l.join(), nv: 3 }); })
  ];

  /* ---- Productos ---- */
  const BODEGA = [["pan", "Pan", 100], ["leche", "Leche", 450], ["huevo", "Huevos", 600], ["arroz", "Arroz", 500], ["azucar", "Azúcar", 400], ["aceite", "Aceite", 900],
    ["fideos", "Fideos", 300], ["atun", "Atún", 600], ["galletas", "Galletas", 150], ["agua", "Agua", 200], ["yogur", "Yogur", 550], ["queso", "Queso", 800]].map(([id, t, precio]) => ({ id, img: id, t, precio }));
  const MERCADO = [["papa", "Papas", 300], ["tomate", "Tomates", 400], ["cebolla", "Cebollas", 300], ["zanahoria", "Zanahorias", 200], ["platano", "Plátanos", 350], ["manzana", "Manzanas", 500],
    ["naranja", "Naranjas", 400], ["palta", "Paltas", 600], ["pollo", "Pollo", 1200], ["pescado", "Pescado", 1500], ["choclo", "Choclo", 250], ["uva", "Uvas", 700]].map(([id, t, precio]) => ({ id, img: id, t, precio }));
  A.PRODUCTOS = [...BODEGA, ...MERCADO];
  const entero = (p) => Object.assign({}, p, { precio: Math.max(100, Math.round(p.precio / 100) * 100) });

  /* ---- Pagar justo ---- */
  A.BANCOS.pagar = () => [
    ...gen(15, () => { const p = entero(A.pick(A.PRODUCTOS)); if (p.precio > 1000) return null; return { tipo: "pagar", precio: p.precio, permitidas: [500, 200, 100], img: p.img, q: p.t + " cuesta " + A.soles(p.precio) + ". Paga justo.", clave: "1" + p.id, nv: 1 }; }),
    ...gen(20, () => { const precio = A.rnd(6, 48) * 100; const p = A.pick(A.PRODUCTOS); return { tipo: "pagar", precio, permitidas: [2000, 1000, 500, 200, 100], img: p.img, q: "Tu compra cuesta " + A.soles(precio) + ". Paga justo.", clave: "2" + precio, nv: 2 }; }),
    ...gen(20, () => { const precio = A.rnd(2, 30) * 100 + A.pick([10, 20, 50, 70, 80, 30]); const p = A.pick(A.PRODUCTOS); return { tipo: "pagar", precio, permitidas: [2000, 1000, 500, 200, 100, 50, 20, 10], img: p.img, q: "Tu compra cuesta " + A.soles(precio) + ". Paga justo.", clave: "3" + precio, nv: 3 }; })
  ];

  /* ---- Dar vuelto (tú eres el cajero) ---- */
  A.BANCOS.vuelto = () => [
    // Nivel 1: el cliente paga justo o el vuelto es una sola moneda/billete
    ...gen(18, () => {
      const p = entero(A.pick(A.PRODUCTOS));
      if (Math.random() < 0.45) { const pago = A.descomponer(p.precio, [1000, 500, 200, 100]); return { tipo: "vuelto", precio: p.precio, pago, permitidas: [1000, 500, 200, 100], img: p.img, q: "Eres el cajero. Vendes " + p.t.toLowerCase() + ". ¿Hay que dar vuelto?", clave: "j" + p.id, nv: 1 }; }
      const v = A.pick([100, 200, 500, 1000]), pago = A.pick([500, 1000, 2000]);
      if (pago - v <= 0) return null;
      return { tipo: "vuelto", precio: pago - v, pago: [pago], permitidas: [1000, 500, 200, 100], img: p.img, q: "Eres el cajero. Vendes " + p.t.toLowerCase() + " a " + A.soles(pago - v) + ". Da el vuelto.", clave: "u" + pago + "-" + v, nv: 1 };
    }),
    // Nivel 2: vuelto de un billete (montos enteros)
    ...gen(22, () => {
      const pago = A.pick([2000, 5000, 10000]), precio = A.rnd(2, pago / 100 - 1) * 100;
      const p = A.pick(A.PRODUCTOS);
      return { tipo: "vuelto", precio, pago: [pago], permitidas: [5000, 2000, 1000, 500, 200, 100], img: p.img, q: "Eres el cajero. La compra cuesta " + A.soles(precio) + ". Da el vuelto.", clave: "b" + pago + "-" + precio, nv: 2 };
    }),
    // Nivel 3: vuelto con monedas y céntimos
    ...gen(22, () => {
      const pago = A.pick([500, 1000, 2000]), precio = A.rnd(1, pago / 100 - 1) * 100 + A.pick([50, 20, 30, 80, 70, 10]);
      if (precio >= pago) return null;
      const p = A.pick(A.PRODUCTOS);
      return { tipo: "vuelto", precio, pago: [pago], permitidas: [1000, 500, 200, 100, 50, 20, 10], img: p.img, q: "Eres el cajero. La compra cuesta " + A.soles(precio) + ". Da el vuelto con monedas.", clave: "c" + pago + "-" + precio, nv: 3 };
    })
  ];

  /* ---- Recibir vuelto: ¿está bien? ---- */
  A.BANCOS.recibir_vuelto = () => [1, 2, 3].flatMap((nv) => gen(14, () => {
    const pago = A.pick(nv === 1 ? [500, 1000] : nv === 2 ? [1000, 2000, 5000] : [1000, 2000]);
    const precio = nv === 3 ? A.rnd(1, pago / 100 - 1) * 100 + A.pick([50, 20, 80]) : A.rnd(1, pago / 100 - 1) * 100;
    if (precio >= pago) return null;
    const v = pago - precio, caso = A.pick(["ok", "ok", "falta", "sobra"]);
    const dado = caso === "ok" ? v : caso === "falta" ? v - (nv === 3 ? 50 : 100) : v + 100;
    if (dado < 0) return null;
    const perm = nv === 3 ? [2000, 1000, 500, 200, 100, 50, 20, 10] : [2000, 1000, 500, 200, 100];
    const lista = A.descomponer(dado, perm);
    const ops = { ok: "Sí, está bien", falta: "No, me falta vuelto", sobra: "No, me dieron de más" };
    return E(`Compras algo de ${A.soles(precio)}. Pagas con ${A.soles(pago)}. Te dan este vuelto. ¿Está bien?`, ops[caso], Object.keys(ops).filter((k) => k !== caso).map((k) => ops[k]), {
      vis: () => el("div", { class: "vuelto-vis" }, el("span", {}, "Te dan:"), lista.length ? A.filaDinero(lista) : el("strong", {}, "nada")), n: 3,
      pista: "El vuelto correcto es " + A.soles(pago) + " menos " + A.soles(precio) + ".", explica: "El vuelto correcto es " + A.soles(v) + ".", clave: nv + "-" + pago + precio + caso, nv
    });
  }));

  /* ---- Bodega y mercado con lista ---- */
  const tienda = (lugar, base) => [1, 2, 3].flatMap((nv) => gen(12, () => {
    const prods = (nv === 3 ? base : base.map(entero)).map((p) => Object.assign({}, p));
    if (nv === 3) prods.forEach((p) => { if (p.precio % 100 === 0 && Math.random() < 0.4) p.precio += 50; });
    const estante = A.sample(prods, nv === 1 ? 6 : 8), lista = A.sample(estante, nv + 1).map((p) => p.id);
    const total = estante.filter((p) => lista.includes(p.id)).reduce((s, p) => s + p.precio, 0);
    if (total > 5000) return null;
    const perm = nv === 3 ? [2000, 1000, 500, 200, 100, 50] : nv === 2 ? [2000, 1000, 500, 200, 100] : [1000, 500, 200, 100];
    return { tipo: "tienda", lugar, estante, lista, permitidas: perm, q: "Compra lo que dice tu lista en " + (lugar === "mercado" ? "el mercado" : "la bodega") + ".", img: lugar, clave: lugar + nv + lista.sort().join(), nv };
  }));
  A.BANCOS.bodega = () => tienda("bodega", BODEGA);
  A.BANCOS.mercado = () => tienda("mercado", MERCADO);

  /* ---- ¿Me alcanza? y comparar precios ---- */
  A.BANCOS.alcanza = () => [
    ...gen(18, () => { const p = entero(A.pick(A.PRODUCTOS)); const tengo = A.pick([200, 500, 1000, 1500]); if (tengo === p.precio) return null; const si = tengo >= p.precio;
      return E(`Tienes ${A.soles(tengo)}. ${p.t} cuesta ${A.soles(p.precio)}. ¿Te alcanza?`, si ? ["Sí, me alcanza", "si"] : ["No, no me alcanza", "no"], [si ? ["No, no me alcanza", "no"] : ["Sí, me alcanza", "si"]], { img: p.img, vis: () => A.filaDinero(A.descomponer(tengo)), n: 2, pista: "Compara: ¿lo que tienes es más que el precio?", clave: "1" + p.id + tengo, nv: [1, 2] }); }),
    ...gen(18, () => { const [a, b] = A.sample(A.PRODUCTOS, 2).map(entero); const tengo = A.pick([1000, 1500, 2000]); const t = a.precio + b.precio; const si = tengo >= t;
      return E(`Tienes ${A.soles(tengo)}. Quieres ${a.t.toLowerCase()} (${A.soles(a.precio)}) y ${b.t.toLowerCase()} (${A.soles(b.precio)}). ¿Te alcanza para los dos?`, si ? "Sí, me alcanza" : "No, no me alcanza", [si ? "No, no me alcanza" : "Sí, me alcanza"], { n: 2, img: a.img, pista: "Primero suma los dos precios: " + A.soles(t) + ".", explica: "Los dos juntos cuestan " + A.soles(t) + ".", clave: "2" + a.id + b.id + tengo, nv: [2, 3] }); })
  ];
  A.BANCOS.comparar = () => gen(32, (i) => {
    const p = A.pick(A.PRODUCTOS), n = i % 3 === 0 ? 3 : 2;
    const precios = new Set();
    while (precios.size < n) precios.add(Math.max(50, p.precio + A.pick([-150, -100, -50, 0, 50, 100, 150, 200])));
    const lista = [...precios], min = Math.min(...lista);
    const tiendas = A.sample(["Bodega Rosita", "Bodega El Sol", "Puesto de Juana", "Minimarket Lima", "Bodega Don Pepe"], n);
    const op = (pr, k) => ({ t: tiendas[k] + ": " + A.soles(pr), img: p.img });
    const okI = lista.indexOf(min);
    return E("¿Dónde está más barato " + p.t.toLowerCase() + "?", op(min, okI), lista.map((pr, k) => (k === okI ? null : op(pr, k))).filter(Boolean),
      { n, pista: "El más barato es el que cuesta menos.", clave: p.id + lista.join(), nv: n === 2 ? [1, 2] : [2, 3] });
  });

  /* ---- Presupuesto semanal y dinero de bolsillo ---- */
  A.BANCOS.presupuesto = (g) => gen(30, () => {
    const teen = g !== "adultos";
    const monto = teen ? A.pick([2000, 2500, 3000]) : A.pick([5000, 7000, 10000]);
    const pasaje = teen ? A.pick([500, 1000]) : A.pick([1000, 1500, 2000]);
    const comida = teen ? A.pick([500, 1000]) : A.pick([1500, 2000, 3000]);
    const ahorro = A.pick([0, 500, 1000]);
    if (pasaje + comida + ahorro > monto) return null;
    const cats = [{ t: "Pasajes", img: "bus", min: pasaje }, { t: teen ? "Refrigerio" : "Comida", img: teen ? "sandwich" : "menu", min: comida }, { t: "Ahorro", img: "alcancia", min: ahorro }, { t: "Gustos", img: teen ? "helado" : "regalo", min: 0 }];
    return { tipo: "presupuesto", monto, cats, paso: teen ? 100 : 500, q: (teen ? "Tu propina de la semana es " : "Tu dinero de la semana es ") + A.soles(monto) + ". Repártelo.", img: "monedero", clave: [monto, pasaje, comida, ahorro].join(), nv: [1, 2, 3] };
  }).concat([
    E("¿Qué es un gasto necesario?", ["El pasaje para ir a estudiar o trabajar", "bus"], [["Un juguete nuevo", "pelota"], ["Una golosina", "galletas"]], { nv: [1, 2] }),
    E("Quieres comprar algo caro. ¿Qué puedes hacer?", ["Ahorrar un poco cada semana", "alcancia"], [["Gastar todo hoy", "galletas"], ["Pedir prestado a un desconocido", "desconocido"]]),
    E("Te sobra dinero al final de la semana. ¿Qué es una buena idea?", ["Guardarlo para ahorrar", "alcancia"], [["Botarlo", "tacho"], ["Dárselo a un desconocido", "desconocido"]]),
    E("¿Dónde guardas tu dinero cuando sales?", ["En un monedero, en un bolsillo seguro", "monedero"], [["En la mano, mostrándolo", "billete_20"], ["Dentro del zapato, sin cuidar", "zapatos"]]),
    E("Un amigo te pide prestado todo tu dinero de pasajes. ¿Qué haces?", ["Le digo que no puedo, lo necesito para mis pasajes", "limite"], [["Se lo doy todo y me quedo sin pasaje", "triste"], ["Me enojo y le grito", "enojado"]], { nv: [2, 3] })
  ]);

  /* ---- Pago con celular (tipo Yape) ---- */
  A.BANCOS.celupago = () => [
    ...gen(24, () => {
      const contacto = A.pick(["Rosa Huamán", "Luis Paredes", "Carmen Torres", "Jorge Quispe", "Ana Mendoza", "Pedro Rojas"]);
      const motivo = A.pick(["el almuerzo", "el pasaje", "las frutas", "el pan", "un regalo", "la merienda"]);
      const monto = A.pick([500, 800, 1000, 1200, 1500, 2000, 350, 750, 1250]);
      return { tipo: "celupago", contacto, monto, motivo, img: "celular_pago", q: "Paga " + A.soles(monto) + " a " + contacto + " por " + motivo + " con el celular.", clave: contacto + monto, nv: monto % 100 ? [2, 3] : [1, 2, 3] };
    }),
    E("Te llega un mensaje: «Dame el código que te llegó para darte un premio». ¿Qué haces?", ["No le doy el código a nadie", "contrasena"], [["Le mando el código", "mensaje"], ["Le pregunto mi saldo", "celular"]]),
    E("Antes de confirmar un pago, ¿qué revisas?", ["El nombre y el monto", "celular_pago"], [["El color de la pantalla", "foto"], ["La hora", "reloj"]]),
    E("Alguien te dice que te pagó, pero no ves el pago en tu celular. ¿Qué haces?", ["Reviso mis movimientos antes de entregar", "celular"], [["Entrego igual sin revisar", "bolsa"], ["Le doy vuelto", "monedero"]]),
    E("¿Con quién puedes compartir la clave de tu celular de pagos?", ["Con nadie", "contrasena"], [["Con cualquier persona", "desconocido"], ["Con quien me la pida por mensaje", "mensaje"]]),
    E("Te equivocaste y pagaste a otra persona. ¿Qué haces?", ["Pido ayuda a alguien de confianza para reclamar", "pedir_ayuda"], [["Nada", "no"], ["Pago otra vez sin revisar", "celular_pago"]], { nv: [2, 3] })
  ];

  /* ---- Cajero automático ---- */
  A.BANCOS.cajero = () => [
    ...gen(24, () => { const monto = A.pick([2000, 5000, 10000, 20000]); const para = A.pick(["el mercado", "pagar la luz", "tus pasajes de la semana", "comprar medicinas", "un regalo", "el alquiler"]); return { tipo: "cajero", tarea: "retiro", monto, img: "cajero_automatico", q: "Necesitas dinero para " + para + ". Retira " + A.soles(monto) + " del cajero automático.", clave: "r" + monto + para }; }),
    ...gen(12, () => { const saldo = A.rnd(10, 90) * 1000; return { tipo: "cajero", tarea: "saldo", saldo, img: "cajero_automatico", q: "Consulta cuánto dinero tienes en tu cuenta.", clave: "s" + saldo, nv: [2, 3] }; }),
    E("Estás en el cajero. Un desconocido quiere ayudarte. ¿Qué haces?", ["Le digo «no, gracias» y pido ayuda en el banco", "limite"], [["Le doy mi tarjeta", "tarjeta"], ["Le digo mi clave", "contrasena"]]),
    E("Cuando escribes tu clave en el cajero, ¿qué haces?", ["Tapo el teclado con mi mano", "contrasena"], [["La digo en voz alta", "hablar"], ["La escribo en la tarjeta", "tarjeta"]]),
    E("El cajero se quedó con tu tarjeta. ¿Qué haces?", ["Llamo al banco o pido ayuda adentro del banco", "llamar"], [["Le pido ayuda a cualquiera en la calle", "desconocido"], ["Me voy sin decir nada", "no"]]),
    E("¿Cuál es un lugar más seguro para usar el cajero?", ["Un cajero dentro de un banco o centro comercial, de día", "banco"], [["Un cajero solo, en la noche", "noche"], ["Uno donde alguien me mira de cerca", "desconocido"]], { nv: [2, 3] })
  ];
})();

/* ---- Ampliación: pago con celular ---- */
(function () {
  "use strict";
  const A = window.A, { E } = A;
  const cp = A.BANCOS.celupago;
  A.BANCOS.celupago = (g) => cp(g).concat([
    E("¿Qué ves en la pantalla después de pagar?", ["Una constancia con el monto y el nombre", "celular_pago"], [["Nada", "no"], ["Un juego", "jugar"]]),
    E("Un vendedor dice «ya te llegó mi pago», pero no lo ves. ¿Qué haces?", ["Reviso mis movimientos antes de entregar", "celular"], [["Le creo y entrego", "bolsa"]], { n: 2 }),
    E("¿Qué haces si pierdes tu celular con la app de pagos?", ["Aviso al banco y a mi familia para bloquearla", "llamar"], [["Nada", "no"]], { n: 2, nv: [2, 3] })
  ]);
})();
