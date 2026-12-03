/* =====================================================================
   APRENDO · datos/numeros.js
   Bancos de NÚMEROS y TIEMPO. La mayoría se generan al azar, por eso
   nunca se acaban. Cada generador crea ejercicios distintos por nivel.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, gen, el } = A;

  const OBJ = { ninos: ["manzana", "pelota", "pato", "flor", "perro", "uva", "abeja"], adol: ["pelota", "manzana", "lapiz", "cuaderno", "huevo", "vaso"], adultos: ["vaso", "llaves", "huevo", "pan", "caja", "lapiz", "taza"] };
  const objs = (g) => OBJ[g] || OBJ.ninos;
  /** Dibuja n objetos iguales en una cuadrícula ordenada para contarlos */
  A.grupoObjetos = (img, n, tachados = 0) => el("div", { class: "grupo-obj" + (n > 10 ? " muchos" : ""), role: "img", "aria-label": n + " " + (A.IMG[img] ? A.IMG[img].alt.toLowerCase() : "objetos") },
    Array.from({ length: n }, (_, i) => el("span", { class: "obj" + (i >= n - tachados ? " tachado" : "") }, A.img(img, { decorativa: true }))));
  const numOps = (r, min, max, extra = {}) => {
    const set = new Set([r]);
    let k = 0;
    while (set.size < 3 && k++ < 50) { const v = r + A.pick([-2, -1, 1, 2, 3, -3]); if (v >= min && v <= max) set.add(v); }
    const [ok, ...malos] = [...set];
    return [{ t: String(ok), ...extra }, malos.map((m) => ({ t: String(m) }))];
  };
  const RANGO = { 1: [1, 5], 2: [4, 10], 3: [8, 20] };

  A.BANCOS.contar = (g) => [1, 2, 3].flatMap((nv) => gen(nv === 1 ? 15 : 20, () => {
    const n = A.rnd(...RANGO[nv]), img = A.pick(objs(g));
    const [ok, malos] = numOps(n, 1, 25);
    const nombre = A.IMG[img] ? A.IMG[img].alt.toLowerCase() : "objetos";
    return E("¿Cuántos hay? Cuenta: " + nombre, ok, malos, { vis: () => A.grupoObjetos(img, n), pista: "Toca cada uno con tu dedo mientras cuentas.", clave: nv + img + n, nv });
  }));

  A.BANCOS.mayor_menor = (g) => [
    ...gen(20, () => {
      const a = A.rnd(1, 6), b = A.rnd(1, 6), img = A.pick(objs(g));
      if (a === b) return null;
      const may = a > b;
      return E("¿Dónde hay más?", { vis: () => A.grupoObjetos(img, may ? a : b), t: "" }, [{ vis: () => A.grupoObjetos(img, may ? b : a), t: "" }], { n: 2, clave: "g" + img + a + b, nv: 1, pista: "Cuenta los dos grupos." });
    }),
    ...gen(25, () => {
      const a = A.rnd(1, 20), b = A.rnd(1, 20); if (a === b) return null;
      const mayor = Math.random() < 0.6;
      const r = mayor ? Math.max(a, b) : Math.min(a, b);
      return E("¿Cuál número es " + (mayor ? "mayor" : "menor") + "?", { t: String(r), vis: () => el("span", { class: "numero-grande" }, r) }, [{ t: String(a + b - r), vis: () => el("span", { class: "numero-grande" }, a + b - r) }],
        { n: 2, clave: "n" + a + b + mayor, nv: 2, pista: mayor ? "El mayor es el que tiene más." : "El menor es el que tiene menos." });
    }),
    ...gen(25, () => {
      const a = A.rnd(10, 99), b = A.rnd(10, 99), c = A.rnd(10, 99); if (new Set([a, b, c]).size < 3) return null;
      const mayor = Math.random() < 0.5, r = mayor ? Math.max(a, b, c) : Math.min(a, b, c);
      return E("¿Cuál número es " + (mayor ? "el mayor" : "el menor") + "?", { t: String(r), vis: () => el("span", { class: "numero-grande" }, r) }, [a, b, c].filter((x) => x !== r).map((x) => ({ t: String(x), vis: () => el("span", { class: "numero-grande" }, x) })),
        { clave: "t" + [a, b, c].join() + mayor, nv: 3, pista: "Mira primero las decenas: el número de la izquierda." });
    })
  ];

  const LIM = { 1: 5, 2: 10, 3: 20 };
  const problema = (g, a, b, suma) => {
    const cosas = g === "ninos" ? [["manzanas", "manzana"], ["pelotas", "pelota"], ["flores", "flor"]] : [["panes", "pan"], ["huevos", "huevo"], ["vasos", "vaso"], ["cuadernos", "cuaderno"]];
    const [n] = A.pick(cosas);
    return suma ? `Tienes ${a} ${n}. Te dan ${b} más. ¿Cuántos tienes ahora?` : `Tienes ${a} ${n}. Usas ${b}. ¿Cuántos te quedan?`;
  };
  A.BANCOS.sumas = (g) => [1, 2, 3].flatMap((nv) => gen(15, () => {
    const a = A.rnd(1, LIM[nv] - 1), b = A.rnd(1, LIM[nv] - a), img = A.pick(objs(g));
    const [ok, malos] = numOps(a + b, 0, 30);
    const conTexto = nv === 3 || Math.random() < 0.4;
    return E(conTexto ? problema(g, a, b, true) : `¿Cuánto es ${a} + ${b}?`, ok, malos, {
      vis: () => el("div", { class: "operacion" }, A.grupoObjetos(img, a), el("span", { class: "signo" }, "+"), A.grupoObjetos(img, b)),
      pista: "Junta los dos grupos y cuenta todo.", explica: `${a} + ${b} = ${a + b}.`, clave: nv + "s" + a + "+" + b + conTexto, nv
    });
  }));
  A.BANCOS.restas = (g) => [1, 2, 3].flatMap((nv) => gen(15, () => {
    const a = A.rnd(2, LIM[nv]), b = A.rnd(1, a - 1), img = A.pick(objs(g));
    const [ok, malos] = numOps(a - b, 0, 30);
    const conTexto = nv === 3 || Math.random() < 0.4;
    return E(conTexto ? problema(g, a, b, false) : `¿Cuánto es ${a} − ${b}?`, ok, malos, {
      vis: () => A.grupoObjetos(img, a, b), voz: conTexto ? undefined : `¿Cuánto es ${a} menos ${b}?`,
      pista: "Los tachados ya no están. Cuenta los que quedan.", explica: `${a} − ${b} = ${a - b}.`, clave: nv + "r" + a + "-" + b + conTexto, nv
    });
  }));

  A.BANCOS.cien = () => [
    ...gen(15, () => { const n = A.rnd(1, 20); const [ok, m] = numOps(n + 1, 1, 30); return E(`¿Qué número sigue después del ${n}?`, ok, m, { vis: () => el("span", { class: "numero-grande" }, n + " → ?"), clave: "s" + n, nv: 1 }); }),
    ...gen(15, () => { const n = A.rnd(2, 20); const [ok, m] = numOps(n - 1, 0, 30); return E(`¿Qué número va antes del ${n}?`, ok, m, { vis: () => el("span", { class: "numero-grande" }, "? → " + n), clave: "a" + n, nv: 1 }); }),
    ...gen(20, () => { const n = A.rnd(20, 99); const [ok, m] = numOps(n + 1, 10, 100); return E(`¿Qué número sigue después del ${n}?`, ok, m, { vis: () => el("span", { class: "numero-grande" }, n + " → ?"), clave: "S" + n, nv: 2 }); }),
    ...gen(20, () => { const n = A.rnd(10, 99); const o = A.shuffle([n, Number(String(n).split("").reverse().join("")) || n + 10, n + 10 > 99 ? n - 10 : n + 10]).filter((v, i, a) => a.indexOf(v) === i && v !== n); return E(`Toca el número ${n}`, { t: String(n), vis: () => el("span", { class: "numero-grande" }, n) }, o.map((x) => ({ t: String(x), vis: () => el("span", { class: "numero-grande" }, x) })), { clave: "t" + n, nv: [2, 3], pista: "Escucha bien: primero las decenas, luego las unidades." }); }),
    ...gen(20, () => { const d = A.rnd(1, 9), u = A.rnd(0, 9), n = d * 10 + u; return E(`¿Cuántas decenas tiene el ${n}?`, String(d), [String(u === d ? (d % 9) + 1 : u), String(d === 9 ? 8 : d + 1)].filter((v, i, a) => v !== String(d) && a.indexOf(v) === i), { vis: () => el("div", { class: "decenas" }, el("span", { class: "numero-grande" }, n), el("span", {}, "▮".repeat(d) + " " + "•".repeat(u))), pista: "Cada barra son 10. Cuenta las barras.", clave: "d" + n, nv: 3 }); }),
    ...gen(15, () => { const n = A.rnd(1, 9) * 10; return E(`¿Qué número sigue? ${n - 10 > 0 ? n - 10 + ", " : ""}${n}, ${n + 10}, …`, String(n + 20), [String(n + 11), String(n + 15)], { clave: "c" + n, nv: 3, pista: "Vamos de 10 en 10." }); })
  ];

  /* ---- La hora ---- */
  const MIN = { 1: [0], 2: [0, 30], 3: [0, 15, 30, 45, 5, 10, 20, 40, 50] };
  A.BANCOS.reloj_leer = () => [1, 2, 3].flatMap((nv) => gen(nv === 1 ? 12 : 20, () => {
    const h = A.rnd(1, 12), m = A.pick(MIN[nv]);
    const otras = [];
    while (otras.length < 3) {
      const h2 = A.rnd(1, 12), m2 = A.pick(MIN[nv]);
      if ((h2 !== h || m2 !== m) && !otras.some((o) => o[0] === h2 && o[1] === m2)) otras.push([h2, m2]);
    }
    const o = (hh, mm) => ({ t: A.horaDigital(hh, mm) + " · " + A.horaTexto(hh, mm) });
    return E("¿Qué hora marca el reloj?", o(h, m), otras.map(([a, b]) => o(a, b)), {
      vis: () => { const d = el("div", { class: "reloj-vis" }); d.innerHTML = A.relojSVG(h, m, 210); return d; },
      pista: "La aguja corta marca la hora. La larga marca los minutos.", clave: nv + ":" + h + ":" + m, nv
    });
  }));
  A.BANCOS.reloj_mover = () => [1, 2, 3].flatMap((nv) => gen(nv === 1 ? 12 : 24, () => {
    const h = A.rnd(1, 12), m = A.pick(MIN[nv]);
    return { tipo: "reloj", h, m, q: "Mueve las agujas a " + A.horaTexto(h, m) + " (" + A.horaDigital(h, m) + ")", clave: nv + "-" + h + ":" + m, nv };
  }));

  /* ---- Días, meses y calendario ---- */
  const D = A.DIAS, Mx = A.MESES;
  const DIA_IMG = ["ir_colegio", "trabajar", "leer", "cocinar", "limpiar", "jugar", "parque"];
  A.BANCOS.dias = (g) => [
    A.O("Ordena los días de la semana. Empieza por el lunes.", D.slice(0, 4).map((d, i) => [A.cap(d), DIA_IMG[i]]), { nv: 1, clave: "o4" }),
    A.O("Ordena los días de la semana desde el lunes.", D.map((d, i) => [A.cap(d), DIA_IMG[i]]), { nv: [2, 3], clave: "o7" }),
    ...D.map((d, i) => E("¿Qué día viene después del " + d + "?", A.cap(D[(i + 1) % 7]), A.sample(D.filter((x, j) => j !== (i + 1) % 7 && j !== i), 2).map(A.cap), { img: "calendario", pista: "Di los días en orden: lunes, martes, miércoles…", nv: [1, 2] })),
    ...D.map((d, i) => E("¿Qué día va antes del " + d + "?", A.cap(D[(i + 6) % 7]), A.sample(D.filter((x, j) => j !== (i + 6) % 7 && j !== i), 2).map(A.cap), { img: "calendario", nv: [2, 3] })),
    ...D.map((d, i) => E("Si hoy es " + d + ", ¿qué día será pasado mañana?", A.cap(D[(i + 2) % 7]), [A.cap(D[(i + 1) % 7]), A.cap(D[(i + 3) % 7])], { img: "calendario", pista: "Pasado mañana es dos días después de hoy.", nv: 3 })),
    E("¿Cuántos días tiene una semana?", "7", ["5", "10"], { img: "semana" }),
    E("¿Qué días son el fin de semana?", "Sábado y domingo", ["Lunes y martes", "Miércoles y jueves"], { img: "parque", nv: [1, 2] }),
    E("¿Cuál es el primer día de la semana de " + (g === "adultos" ? "trabajo" : "colegio") + "?", "Lunes", ["Domingo", "Viernes"], { img: g === "adultos" ? "trabajar" : "ir_colegio" }),
    E("¿Qué día viene después del viernes?", "Sábado", ["Jueves", "Lunes"], { img: "calendario" })
  ];
  A.BANCOS.calendario = () => [
    ...gen(30, () => {
      const mes = A.rnd(0, 11), anio = A.pick([2026, 2027]), dias = new Date(anio, mes + 1, 0).getDate(), dia = A.rnd(1, dias);
      const ds = D[(new Date(anio, mes, dia).getDay() + 6) % 7];
      return { tipo: "calendario", mes, anio, dia, q: "Toca el " + ds + " " + dia + " de " + Mx[mes] + ".", clave: anio + "-" + mes + "-" + dia, pista: "Busca el número " + dia + "." };
    }),
    ...Mx.map((m, i) => E("¿Qué mes viene después de " + m + "?", A.cap(Mx[(i + 1) % 12]), A.sample(Mx.filter((x, j) => j !== (i + 1) % 12 && j !== i), 2).map(A.cap), { img: "calendario", nv: [2, 3] })),
    E("¿Cuántos meses tiene un año?", "12", ["7", "30"], { img: "calendario" }),
    E("¿En qué mes es Navidad?", "Diciembre", ["Julio", "Marzo"], { img: "regalo" }),
    E("¿En qué mes es el Día de la Independencia del Perú (Fiestas Patrias)?", "Julio", ["Enero", "Octubre"], { img: "fiesta" }),
    E("¿Cuál es el primer mes del año?", "Enero", ["Diciembre", "Junio"], { img: "calendario" }),
    A.O("Ordena los meses desde enero.", Mx.slice(0, 6).map((m) => [A.cap(m), "calendario"]), { nv: [2, 3] })
  ];

  /* ---- Rutina del día ---- */
  A.BANCOS.rutina = (g) => {
    const lugar = g === "adultos" ? ["Ir a trabajar", "trabajar"] : ["Ir al colegio", "ir_colegio"];
    const man = [["Despertarme", "despertar"], ["Bañarme", "banarse"], ["Vestirme", "vestirse"], ["Desayunar", "desayunar"], lugar];
    const noche = [["Cenar", "cenar"], ["Cepillarme los dientes", "cepillarse"], ["Ponerme la pijama", "pijama"], ["Dormir", "dormir"]];
    const momentos = [["Desayunar", "desayunar", "m"], ["Despertarme", "despertar", "m"], ["Almorzar", "almorzar", "t"], ["Hacer la merienda", "platano", "t"], ["Cenar", "cenar", "n"], ["Dormir", "dormir", "n"], ["Ponerme la pijama", "pijama", "n"], [lugar[0], lugar[1], "m"]];
    return [
      A.O("Ordena tu mañana.", man.slice(0, 3), { nv: 1 }), A.O("Ordena tu mañana.", man, { nv: [2, 3] }),
      A.O("Ordena tu noche.", noche.slice(1), { nv: 1 }), A.O("Ordena tu noche.", noche, { nv: [2, 3] }),
      { tipo: "clasificar", q: "¿Cuándo hago cada cosa?", cajas: [{ id: "m", t: "Mañana", img: "manana" }, { id: "t", t: "Tarde", img: "tarde" }, { id: "n", t: "Noche", img: "noche" }], items: momentos.map(([t, img, b]) => ({ t, img, b })) },
      ...momentos.map(([t, img, b]) => E("¿Cuándo hago esto: " + t.toLowerCase() + "?", [{ m: "En la mañana", t: "En la tarde", n: "En la noche" }[b], { m: "manana", t: "tarde", n: "noche" }[b]],
        ["m", "t", "n"].filter((x) => x !== b).map((x) => [{ m: "En la mañana", t: "En la tarde", n: "En la noche" }[x], { m: "manana", t: "tarde", n: "noche" }[x]]), { img })),
      ...gen(20, () => {
        const h = A.pick([7, 8, 9, 10, 1, 2, 3, 6, 7, 8]), act = A.pick(man.concat(noche));
        const dur = A.pick([1, 2]);
        return E(`Empiezo a las ${h} y demoro ${dur} hora${dur > 1 ? "s" : ""}. ¿A qué hora termino?`, A.horaDigital(h + dur, 0), [A.horaDigital(h + dur + 1, 0), A.horaDigital(h, 0)], { img: "reloj", clave: "d" + h + dur, nv: 3, pista: "Suma las horas al reloj." });
      })
    ];
  };
})();

/* ---- Ampliación: más ejercicios de días y rutina ---- */
(function () {
  "use strict";
  const A = window.A, { E } = A;
  const dias = A.BANCOS.dias, rutina = A.BANCOS.rutina;
  A.BANCOS.dias = (g) => dias(g).concat([
    E("Hoy es sábado. ¿Mañana es día de " + (g === "adultos" ? "trabajo" : "colegio") + "?", ["No, mañana es domingo", "parque"], [["Sí, mañana es lunes", "calendario"]], { n: 2, nv: [2, 3] }),
    E("¿Qué día está entre el martes y el jueves?", "Miércoles", ["Lunes", "Viernes"], { img: "calendario", nv: [2, 3] }),
    E("¿Cuál es el último día de la semana?", "Domingo", ["Lunes", "Miércoles"], { img: "calendario" }),
    E("Ayer fue lunes. ¿Qué día es hoy?", "Martes", ["Domingo", "Jueves"], { img: "calendario", nv: [2, 3] }),
    E("¿Cuántos días hay de lunes a viernes?", "5", ["7", "2"], { img: "semana", nv: [2, 3], pista: "Cuenta: lunes, martes, miércoles, jueves, viernes." }),
    E("¿Qué palabra es un día de la semana?", "Jueves", ["Julio", "Mañana"], { img: "calendario" })
  ]);
  A.BANCOS.rutina = (g) => rutina(g).concat([
    E("¿Qué haces antes de dormir?", ["Me cepillo los dientes", "cepillarse"], [["Desayuno", "desayunar"], ["Voy a " + (g === "adultos" ? "trabajar" : "clases"), g === "adultos" ? "trabajar" : "ir_colegio"]]),
    E("¿Qué haces apenas te despiertas?", ["Me levanto y me aseo", "despertar"], [["Ceno", "cenar"], ["Me pongo la pijama", "pijama"]]),
    E("¿Qué comida es en la noche?", ["La cena", "cenar"], [["El desayuno", "desayunar"], ["La merienda de la mañana", "platano"]]),
    E("¿Qué comida es al mediodía?", ["El almuerzo", "almorzar"], [["La cena", "cenar"], ["El desayuno", "desayunar"]])
  ]);
})();
