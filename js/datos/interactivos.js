/* =====================================================================
   APRENDO · datos/interactivos.js
   Bancos de los juegos muy visuales: poner la mesa, cepillar los dientes
   y partes del cuerpo.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, gen } = A;

  /* ---- Poner la mesa ---- */
  const MENUS = {
    almuerzo: { cosas: { 1: ["plato", "tenedor", "vaso"], 2: ["plato", "tenedor", "cuchillo", "vaso", "servilleta"], 3: ["plato", "tenedor", "cuchillo", "cuchara", "vaso", "servilleta"] }, comida: ["🍝", "🍛", "🍗", "🥘"], q: "Pon la mesa para el almuerzo." },
    desayuno: { cosas: { 1: ["taza", "plato", "cuchara"], 2: ["taza", "plato", "cuchara", "platito", "servilleta"], 3: ["taza", "plato", "cuchara", "platito", "servilleta", "cuchillo"] }, comida: ["🥞", "🍳", "🥐"], q: "Pon la mesa para el desayuno." },
    sopa: { cosas: { 1: ["plato", "cuchara", "vaso"], 2: ["plato", "cuchara", "vaso", "servilleta", "platito"], 3: ["plato", "cuchara", "vaso", "servilleta", "platito", "tenedor"] }, comida: ["🍲", "🥣"], q: "Pon la mesa para tomar sopa." }
  };
  A.BANCOS.mesa = () => [1, 2, 3].flatMap((nv) => gen(12, (i) => {
    const k = Object.keys(MENUS)[i % 3], m = MENUS[k];
    const comida = A.pick(m.comida);
    const extras = nv === 3 ? A.sample(["pelota", "zapatos", "llaves", "peine", "jabon"], 2) : [];
    return { tipo: "mesa", cosas: m.cosas[nv], comida, extras, q: m.q, img: "mesa_plato", pista: "Mira las sombras en el mantel.", clave: nv + k + comida + extras.join() + i, nv };
  }));

  /* ---- Cepillar los dientes ---- */
  A.BANCOS.dientes = () => [1, 2, 3].flatMap((nv) => gen(12, (i) => ({
    tipo: "cepillar", q: nv === 1 ? "¡Limpia los dientes! Frótalos con tu dedo." : nv === 2 ? "Pon pasta y cepilla los dientes." : "Pon pasta, cepilla todos los dientes y enjuágate.",
    img: "cepillarse", manchas: [0, 3, 5, 7][nv] + (i % 2), clave: "d" + nv + i, nv
  })));

  /* ---- Partes del cuerpo (adolescentes y adultos) ---- */
  const BASICAS = ["cabeza", "pecho", "brazos", "manos", "piernas", "pies", "cuello", "barriga"];
  const ARTIC = ["hombros", "codos", "munecas", "cadera", "rodillas", "tobillos"];
  const CARA = ["ojos", "nariz", "boca", "orejas"];
  A.BANCOS.partes_cuerpo = () => [
    ...gen(10, () => { const p = A.sample(BASICAS, 4); return { tipo: "cuerpo", modo: "etiquetar", partes: p, q: "Lleva cada nombre a su número en el cuerpo.", clave: "1" + p.sort().join(), nv: 1 }; }),
    ...gen(10, () => { const p = [...A.sample(BASICAS, 3), ...A.sample(ARTIC, 3)]; return { tipo: "cuerpo", modo: "etiquetar", partes: p, q: "Lleva cada nombre a su número en el cuerpo.", clave: "2" + p.sort().join(), nv: 2 }; }),
    ...gen(10, () => { const p = [...A.sample(ARTIC, 5), ...A.sample(CARA, 1), ...A.sample(BASICAS, 2)]; return { tipo: "cuerpo", modo: "etiquetar", partes: p, q: "Lleva cada nombre a su número en el cuerpo.", clave: "3" + p.sort().join(), nv: 3 }; }),
    ...[...BASICAS, ...ARTIC, ...CARA].map((k) => ({ tipo: "cuerpo", modo: "tocar", parte: k, partes: [...BASICAS, ...ARTIC, ...CARA], q: "Toca: " + A.PARTES[k][0].toLowerCase(), clave: "t" + k, nv: BASICAS.includes(k) ? [1, 2] : [2, 3] })),
    E("¿Dónde se dobla el brazo?", "En el codo", ["En el hombro", "En la cadera"], { img: "mano" }),
    E("¿Dónde se dobla la pierna?", "En la rodilla", ["En el tobillo", "En el cuello"], { img: "pie" }),
    E("¿Qué une la mano con el brazo?", "La muñeca", ["El codo", "La rodilla"], { img: "mano" }),
    E("¿Qué une el pie con la pierna?", "El tobillo", ["La cadera", "La muñeca"], { img: "pie" }),
    E("¿Qué une la cabeza con el cuerpo?", "El cuello", ["El hombro", "La cadera"]),
    E("¿Dónde se pone el reloj?", "En la muñeca", ["En el tobillo", "En el cuello"], { img: "reloj" }),
    E("Te golpeaste la rodilla jugando. ¿Qué parte te duele?", "La pierna", ["El brazo", "La cabeza"], { img: "dolor" })
  ];
})();
