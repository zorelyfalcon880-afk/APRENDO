/* =====================================================================
   APRENDO · datos/vida.js
   Bancos de VIDA DIARIA Y AUTONOMÍA: higiene, cocina, limpieza,
   aparatos, merienda y etiquetas con fecha de vencimiento.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen, el } = A;

  /** Convierte una lista [texto, imagen, true/false] en preguntas de "¿Está bien?" y en cajas para clasificar */
  A.bienMal = function (lista, cajaSi, cajaNo, pregunta) {
    const out = lista.map(([t, img, ok, porque]) => E(pregunta || "¿Está bien hacer esto?", ok ? [cajaSi[0], cajaSi[1]] : [cajaNo[0], cajaNo[1]], [ok ? [cajaNo[0], cajaNo[1]] : [cajaSi[0], cajaSi[1]]],
      { img, vis: () => el("p", { class: "situacion" }, t), voz: t + ". " + (pregunta || "¿Está bien hacer esto?"), n: 2, explica: porque, clave: t }));
    out.push(...gen(10, () => {
      const set = A.sample(lista, 6);
      return { tipo: "clasificar", q: "Pon cada acción en su caja.", cajas: [{ id: "s", t: cajaSi[0], img: cajaSi[1] }, { id: "n", t: cajaNo[0], img: cajaNo[1] }], items: set.map(([t, img, ok]) => ({ t, img, b: ok ? "s" : "n" })), clave: set.map((x) => x[0]).sort().join(), nv: [2, 3] };
    }));
    return out;
  };

  /* ---- Higiene ---- */
  A.BANCOS.higiene = (g) => [
    O("Ordena: me lavo las manos.", [["Mojo mis manos", "mojar_manos"], ["Pongo jabón", "jabon"], ["Froto mis manos", "frotar"], ["Me enjuago", "enjuagar"], ["Me seco con la toalla", "secar"]], { nv: [2, 3] }),
    O("Ordena: me lavo las manos.", [["Mojo mis manos", "mojar_manos"], ["Pongo jabón", "jabon"], ["Me seco", "secar"]], { nv: 1 }),
    O("Ordena: me cepillo los dientes.", [["Pongo pasta en el cepillo", "pasta"], ["Cepillo mis dientes", "cepillarse"], ["Me enjuago la boca", "enjuagar"], ["Lavo y guardo el cepillo", "cepillo"]], { nv: [1, 2, 3] }),
    O("Ordena: me baño.", [["Preparo mi toalla y mi ropa limpia", "toalla"], ["Abro la ducha y reviso que el agua no queme", "banarse"], ["Me lavo con jabón y champú", "champu"], ["Me enjuago", "enjuagar"], ["Me seco y me visto", "vestirse"]], { nv: [2, 3] }),
    O("Ordena: uso el baño.", [["Uso el inodoro", "bano_lugar"], ["Me limpio con papel", "papel"], ["Jalo la palanca", "agua_vida"], ["Me lavo las manos", "lavar_manos"]], { nv: [1, 2, 3] }),
    O("Ordena: me peino.", [["Me miro en el espejo", "mirar"], ["Paso el peine despacio", "peine"], ["Guardo el peine", "guardar"]], { nv: 1 }),
    ...A.bienMal([
      ["Lavarme las manos antes de comer", "lavar_manos", true, "Así quito los microbios."], ["Lavarme las manos después de ir al baño", "lavar_manos", true], ["Comer sin lavarme las manos", "almorzar", false, "Las manos sucias tienen microbios."],
      ["Cepillarme los dientes después de comer", "cepillarse", true], ["Compartir mi cepillo de dientes", "cepillo", false, "El cepillo es personal."], ["Bañarme todos los días", "banarse", true],
      ["Usar ropa limpia", "polera", true], ["Taparme la boca al toser", "enfermo", true], ["Estornudar sobre la comida", "enfermo", false], ["Cortarme las uñas cuando están largas", "mano", true],
      ["Ponerme la ropa sucia otra vez", "polera", false], ["Peinarme antes de salir", "peine", true]
    ], ["Está bien", "si"], ["No está bien", "no"]),
    E("¿Qué usas para lavarte las manos?", ["Agua y jabón", "jabon"], [["Solo papel", "papel"], ["Aceite", "aceite"]]),
    E("¿Con qué te secas después de bañarte?", ["Con una toalla", "toalla"], [["Con la cortina", "casa"], ["Con la ropa sucia", "polera"]]),
    E("¿Qué usas para cepillarte los dientes?", ["Cepillo y pasta dental", "cepillo"], [["Jabón de ropa", "detergente"], ["Peine", "peine"]]),
    E("¿Cuándo te cepillas los dientes?", ["Después de comer y antes de dormir", "cepillarse"], [["Una vez al mes", "calendario"], ["Nunca", "no"]]),
    E("¿Para qué sirve el champú?", ["Para lavar el cabello", "champu"], [["Para lavar los platos", "plato"], ["Para beber", "agua"]]),
    g !== "ninos" ? E("¿Para qué sirve el desodorante?", ["Para evitar el mal olor del cuerpo", "desodorante"], [["Para limpiar la mesa", "mesa"], ["Para el cabello", "peine"]]) : E("¿Qué haces si tus manos están sucias?", ["Me las lavo", "lavar_manos"], [["Me las limpio en la ropa", "polera"], ["Nada", "no"]])
  ];

  /* ---- Cocina con recetas simples y seguridad ---- */
  A.BANCOS.cocina = (g) => [
    O("Receta: ensalada de frutas.", [["Me lavo las manos", "lavar_manos"], ["Lavo las frutas", "agua_vida"], ["Corto las frutas con cuidado", "tabla"], ["Pongo las frutas en un plato", "ensalada"], ["Sirvo y como", "almorzar"]], { nv: [2, 3] }),
    O("Receta: pan con queso.", [["Me lavo las manos", "lavar_manos"], ["Abro el pan", "pan"], ["Pongo el queso", "queso"], ["Lo sirvo en un plato", "plato"]], { nv: [1, 2] }),
    O("Receta: vaso de leche con avena.", [["Me lavo las manos", "lavar_manos"], ["Sirvo la leche en un vaso", "leche"], ["Agrego la avena", "arroz"], ["Muevo con una cuchara", "taza"]], { nv: [1, 2] }),
    O("Receta: huevo sancochado (con ayuda).", [["Pongo agua en la olla", "olla"], ["Pongo el huevo en el agua", "huevo"], ["Prendo la cocina con ayuda", "cocina"], ["Espero 10 minutos", "reloj"], ["Apago la cocina", "cocina"], ["Saco el huevo con cuidado", "huevo"]], { nv: 3 }),
    O("Receta: limonada.", [["Lavo los limones", "naranja"], ["Corto y exprimo los limones", "tabla"], ["Mezclo con agua", "agua"], ["Agrego un poco de azúcar", "azucar"]], { nv: [2, 3] }),
    O("Ordena: después de cocinar.", [["Apago la cocina", "cocina"], ["Lavo los platos", "plato"], ["Limpio la mesa", "limpiar"], ["Saco la basura", "tacho"]], { nv: [2, 3] }),
    ...A.bienMal([
      ["Lavarme las manos antes de cocinar", "lavar_manos", true], ["Tocar la olla caliente sin trapo", "olla", false, "Te puedes quemar."], ["Cortar con el cuchillo lejos de los dedos", "cuchillo", true],
      ["Dejar la cocina prendida y salir", "cocina", false, "Puede causar un incendio."], ["Pedir ayuda para usar la cocina", "pedir_ayuda", true], ["Jugar con fósforos", "fosforos", false],
      ["Lavar las frutas antes de comerlas", "manzana", true], ["Guardar la leche en la refrigeradora", "refrigeradora", true], ["Poner el mango de la olla hacia afuera", "olla", false, "Alguien la puede tumbar."],
      ["Limpiar lo que se derramó", "limpiar", true], ["Correr en la cocina", "deporte", false], ["Usar la tabla para cortar", "tabla", true]
    ], ["Seguro", "seguro"], ["Peligroso", "peligro_pic"], "¿Es seguro hacer esto en la cocina?"),
    E("¿Qué usas para cortar el pan?", ["Un cuchillo, con cuidado", "cuchillo"], [["Las tijeras del colegio", "tijeras"], ["Las manos sucias", "mano"]]),
    E("¿Dónde guardas la leche abierta?", ["En la refrigeradora", "refrigeradora"], [["En el ropero", "ropero"], ["Al sol", "calor"]]),
    E("¿Con qué agarras una olla caliente?", ["Con un trapo o agarrador", "olla"], [["Con la mano", "mano"], ["Con papel higiénico", "papel"]]),
    E("Se derramó agua en el piso de la cocina. ¿Qué haces?", ["La seco para no resbalar", "trapeador"], [["La dejo así", "piso_mojado"], ["Salto encima", "deporte"]]),
    E("Hueles gas en la cocina. ¿Qué haces?", ["No prendo nada, abro la ventana y aviso", "pedir_ayuda"], [["Prendo un fósforo", "fosforos"], ["Me quedo ahí", "cocina"]], { nv: [2, 3] })
  ];

  /* ---- Comprar y preparar una merienda ---- */
  A.BANCOS.merienda = (g) => [
    O("Ordena: preparo mi merienda.", [["Me lavo las manos", "lavar_manos"], ["Elijo una fruta", "platano"], ["La pongo en un plato", "plato"], ["Como sentado", "silla"], ["Limpio mi lugar", "limpiar"]], { nv: [1, 2, 3] }),
    O("Ordena: compro mi merienda.", [["Reviso cuánto dinero tengo", "monedero"], ["Voy a la bodega", "bodega"], ["Elijo lo que quiero", "yogur"], ["Pago y espero mi vuelto", "pagar"], ["Guardo mi vuelto", "monedero"]], { nv: [2, 3] }),
    ...gen(14, () => {
      const p = A.pick(A.PRODUCTOS.filter((x) => x.precio <= 600));
      const tengo = A.pick([300, 500, 1000]);
      const precio = Math.max(100, Math.round(p.precio / 100) * 100);
      return { tipo: "pagar", precio, permitidas: [500, 200, 100], img: p.img, q: "Compras " + p.t.toLowerCase() + " para tu merienda. Cuesta " + A.soles(precio) + ". Paga justo.", clave: "m" + p.id + tengo };
    }),
    ...A.bienMal([
      ["Una fruta", "manzana", true], ["Un yogur", "yogur", true], ["Pan con queso", "sandwich", true], ["Agua", "agua", true], ["Un plátano", "platano", true], ["Una ensalada de frutas", "ensalada", true],
      ["Muchas golosinas", "galletas", false, "Las golosinas tienen mucha azúcar."], ["Gaseosa todos los días", "gaseosa", false], ["Helado en lugar del almuerzo", "helado", false], ["Comer solo dulces", "galletas", false]
    ], ["Saludable", "seguro"], ["Poco saludable", "no"], "¿Es una merienda saludable?"),
    E("¿Qué bebida es más saludable?", ["Agua", "agua"], [["Gaseosa", "gaseosa"]], { n: 2 }),
    E("¿Qué haces antes de comer tu merienda?", ["Me lavo las manos", "lavar_manos"], [["Juego con la pelota", "pelota"], ["Toco la basura", "tacho"]])
  ];

  /* ---- Limpieza del hogar ---- */
  A.BANCOS.limpieza = () => [
    O("Ordena: barro el piso.", [["Tomo la escoba", "escoba"], ["Barro la basura en un montón", "barrer"], ["La recojo con el recogedor", "recogedor"], ["La boto al tacho", "tacho"]], { nv: [1, 2, 3] }),
    O("Ordena: lavo los platos.", [["Boto los restos de comida", "tacho"], ["Mojo los platos", "agua_vida"], ["Les pongo detergente con la esponja", "detergente"], ["Los enjuago", "enjuagar"], ["Los pongo a secar", "plato"]], { nv: [2, 3] }),
    O("Ordena: tiendo mi cama.", [["Estiro la sábana", "cama"], ["Pongo la frazada encima", "cama"], ["Acomodo la almohada", "dormir"]], { nv: 1 }),
    O("Ordena: trapeo el piso.", [["Barro primero", "escoba"], ["Pongo agua y limpiador en el balde", "balde"], ["Mojo y exprimo el trapeador", "trapeador"], ["Trapeo desde adentro hacia la puerta", "trapeador"], ["Pongo el cartel de piso mojado", "piso_mojado"]], { nv: 3 }),
    { tipo: "clasificar", q: "¿Para qué sirve cada cosa?", cajas: [{ id: "p", t: "Limpiar el piso", img: "barrer" }, { id: "r", t: "Lavar ropa", img: "lavar_ropa" }, { id: "c", t: "Cuerpo", img: "banarse" }],
      items: [["Escoba", "p", "escoba"], ["Trapeador", "p", "trapeador"], ["Recogedor", "p", "recogedor"], ["Detergente", "r", "detergente"], ["Tendedero", "r", "tendedero"], ["Jabón", "c", "jabon"], ["Champú", "c", "champu"], ["Toalla", "c", "toalla"]].map(([t, b, img]) => ({ t, b, img })) },
    ...gen(8, () => { const set = A.sample([["Escoba", "escoba"], ["Recogedor", "recogedor"], ["Balde", "balde"], ["Trapeador", "trapeador"], ["Tacho de basura", "tacho"], ["Guantes de limpieza", "guantes_limpieza"], ["Detergente", "detergente"]], 4);
      return { tipo: "unir", q: "Une cada palabra con su imagen.", pares: set.map(([t, img]) => ({ a: { t }, b: { img } })), clave: set.map((x) => x[1]).sort().join() }; }),
    E("¿Qué usas para barrer?", ["La escoba", "escoba"], [["La toalla", "toalla"], ["El peine", "peine"]]),
    E("¿Dónde se bota la basura?", ["En el tacho de basura", "tacho"], [["En el piso", "barrer"], ["Por la ventana", "casa"]]),
    E("¿Qué te pones en las manos para usar lejía?", ["Guantes de limpieza", "guantes_limpieza"], [["Nada", "mano"], ["Guantes de lana", "guantes"]], { nv: [2, 3] }),
    E("¿Se puede mezclar lejía con otros limpiadores?", ["No, es peligroso", "peligro_pic"], [["Sí, limpia mejor", "lejia"]], { n: 2, nv: [2, 3] }),
    E("Terminaste de jugar. ¿Qué haces con tus cosas?", ["Las guardo en su lugar", "guardar"], [["Las dejo en el piso", "barrer"], ["Las escondo en la cama", "cama"]]),
    E("El piso está mojado. ¿Qué cartel pones?", ["Cuidado: piso mojado", "piso_mojado"], [["Salida", "salida"], ["Baño", "bano"]], { nv: [2, 3] }),
    E("¿Cada cuánto sacas la basura?", ["Cuando el tacho está lleno o cuando pasa el camión", "tacho"], [["Nunca", "no"], ["Una vez al año", "calendario"]]),
    E("¿Qué limpias primero: el piso o la mesa?", ["La mesa, y después el piso", "mesa"], [["El piso, y después la mesa", "barrer"]], { n: 2, nv: 3, pista: "Lo que cae de la mesa termina en el piso." })
  ];

  /* ---- Uso seguro de aparatos ---- */
  A.BANCOS.aparatos = () => [
    ...A.bienMal([
      ["Desenchufar jalando el cable", "enchufe", false, "Se jala del enchufe, no del cable."], ["Tocar el enchufe con las manos mojadas", "enchufe", false, "Puede darte corriente."], ["Secarme las manos antes de enchufar", "secar", true],
      ["Meter un tenedor en la tostadora", "peligro_electrico", false], ["Pedir ayuda si un aparato hace chispas", "pedir_ayuda", true], ["Apagar la plancha después de usarla", "plancha", true],
      ["Usar el microondas con un plato de metal", "microondas", false, "El metal hace chispas en el microondas."], ["Leer las instrucciones o pedir que me expliquen", "leer", true], ["Cargar el celular en la cama tapado", "cargador", false],
      ["Dejar la licuadora enchufada mientras la lavo", "licuadora", false], ["Desconectar el hervidor antes de servir", "hervidor", true], ["Apagar la luz cuando salgo del cuarto", "foco", true]
    ], ["Seguro", "seguro"], ["Peligroso", "peligro_pic"], "¿Es seguro?"),
    O("Ordena: uso el microondas (con ayuda).", [["Pongo la comida en un plato que no sea de metal", "plato"], ["Cierro la puerta", "microondas"], ["Marco el tiempo y presiono iniciar", "reloj"], ["Espero que termine", "esperar"], ["Saco el plato con cuidado: puede estar caliente", "plato"]], { nv: [2, 3] }),
    O("Ordena: uso el hervidor.", [["Pongo agua en el hervidor", "agua_vida"], ["Lo enchufo con las manos secas", "enchufe"], ["Lo prendo y espero", "hervidor"], ["Lo desenchufo y sirvo con cuidado", "taza"]], { nv: [1, 2] }),
    O("Ordena: cargo mi celular.", [["Conecto el cargador al enchufe", "cargador"], ["Conecto el celular", "celular"], ["Lo dejo sobre la mesa, no en la cama", "mesa"], ["Lo desconecto cuando está cargado", "enchufe"]], { nv: [2, 3] }),
    E("¿Qué señal significa peligro eléctrico?", { img: "peligro_electrico", t: "" }, [{ img: "salida", t: "" }, { img: "bano", t: "" }], { voz: "¿Qué señal significa peligro eléctrico?" }),
    E("Un cable está pelado. ¿Qué haces?", ["No lo toco y aviso a un adulto", "pedir_ayuda"], [["Lo toco para ver", "mano"], ["Lo arreglo con cinta yo solo", "tijeras"]]),
    E("¿Con qué no se debe tocar un enchufe?", ["Con las manos mojadas", "enchufe"], [["Con las manos secas", "secar"]], { n: 2 })
  ];

  /* ---- Etiquetas y fechas de vencimiento ---- */
  A.etiqueta = (p, vence, extra) => el("div", { class: "etiqueta", role: "img", "aria-label": "Etiqueta de " + p.t + ". Vence el " + vence.d + " de " + A.MESES[vence.m] + " de " + vence.a },
    A.img(p.img, { cls: "etq-img", decorativa: true }), el("div", {}, el("strong", {}, p.t.toUpperCase()), extra ? el("span", {}, extra) : null,
      el("span", { class: "vence" }, "Vence: " + String(vence.d).padStart(2, "0") + "/" + String(vence.m + 1).padStart(2, "0") + "/" + vence.a)));
  A.BANCOS.etiquetas = () => {
    const prods = [["leche", "Leche"], ["yogur", "Yogur"], ["queso", "Queso"], ["pan", "Pan de molde"], ["atun", "Atún"], ["galletas", "Galletas"], ["huevo", "Huevos"], ["medicina", "Medicina"]].map(([img, t]) => ({ img, t }));
    const hoyTxt = (h) => "Hoy es " + h.d + " de " + A.MESES[h.m] + " de " + h.a + ".";
    return [
      ...gen(20, () => {
        const p = A.pick(prods), hoy = { d: A.rnd(5, 25), m: A.rnd(0, 11), a: 2027 };
        const venc = Math.random() < 0.5;
        const v = venc ? { d: hoy.d, m: (hoy.m + 11) % 12, a: hoy.m === 0 ? 2026 : 2027 } : { d: hoy.d, m: (hoy.m + 1) % 12, a: hoy.m === 11 ? 2028 : 2027 };
        return E(hoyTxt(hoy) + " Mira la fecha. ¿Se puede usar?", venc ? ["No, ya venció", "vencido"] : ["Sí, todavía no vence", "si"], [venc ? ["Sí, todavía no vence", "si"] : ["No, ya venció", "vencido"]],
          { vis: () => A.etiqueta(p, v), n: 2, pista: "Compara el mes de la etiqueta con el mes de hoy.", explica: venc ? "Si ya venció, no se come. Se bota." : "Todavía está bien.", clave: p.img + v.m + venc, nv: [1, 2] });
      }),
      ...gen(16, () => {
        const p = A.pick(prods), hoy = { d: A.rnd(10, 20), m: A.rnd(0, 11), a: 2027 };
        const dif = A.pick([-3, -1, 2, 5]);
        const v = { d: hoy.d + dif, m: hoy.m, a: 2027 };
        const venc = dif < 0;
        return E(hoyTxt(hoy) + " ¿Se puede usar este producto?", venc ? ["No, venció hace " + -dif + " día" + (dif === -1 ? "" : "s"), "vencido"] : ["Sí, vence en " + dif + " días", "si"], [venc ? ["Sí, todavía está bien", "si"] : ["No, ya venció", "vencido"]],
          { vis: () => A.etiqueta(p, v), n: 2, pista: "Mismo mes: compara el día.", clave: p.img + dif + hoy.d, nv: [2, 3] });
      }),
      ...gen(10, () => {
        const p = A.pick(prods), peso = A.pick(["1 litro", "500 gramos", "1 kilo", "170 gramos"]), precio = A.rnd(2, 12) * 100 + A.pick([0, 50]);
        const v = { d: A.rnd(1, 28), m: A.rnd(0, 11), a: 2027 };
        const preg = A.pick(["vence", "precio"]);
        return preg === "vence"
          ? E("¿Qué mes vence este producto?", A.cap(A.MESES[v.m]), A.sample(A.MESES.filter((x, i) => i !== v.m), 2).map(A.cap), { vis: () => A.etiqueta(p, v, peso + " · " + A.soles(precio)), clave: "m" + p.img + v.m, nv: 3, pista: "El mes es el número del medio de la fecha." })
          : E("¿Cuánto cuesta este producto?", A.soles(precio), [A.soles(precio + 100), A.soles(precio + 250)], { vis: () => A.etiqueta(p, v, peso + " · " + A.soles(precio)), clave: "p" + p.img + precio, nv: 3 });
      }),
      E("Un producto ya venció. ¿Qué haces?", ["No lo como y lo boto", "tacho"], [["Me lo como igual", "almorzar"], ["Se lo regalo a alguien", "regalo"]]),
      E("Un tarro está hinchado o abollado. ¿Qué haces?", ["No lo uso", "vencido"], [["Lo abro y lo como", "atun"]], { n: 2, nv: [2, 3] }),
      E("¿Dónde busco la fecha de vencimiento?", ["En la etiqueta o el envase", "leer"], [["En el ticket del bus", "bus"], ["En la puerta", "casa"]])
    ];
  };
})();

/* ---- Ampliación: limpieza y aparatos ---- */
(function () {
  "use strict";
  const A = window.A, { E, O } = A;
  const lim = A.BANCOS.limpieza, apa = A.BANCOS.aparatos;
  A.BANCOS.limpieza = (g) => lim(g).concat([
    O("Ordena: saco la basura.", [["Cierro la bolsa del tacho", "tacho"], ["La saco con cuidado", "bolsa"], ["La llevo al lugar o al camión", "calle"], ["Pongo una bolsa nueva", "tacho"], ["Me lavo las manos", "lavar_manos"]], { nv: [2, 3] }),
    O("Ordena: limpio la mesa después de comer.", [["Recojo los platos", "plato"], ["Boto los restos", "tacho"], ["Paso un trapo húmedo", "limpiar"]], { nv: [1, 2] }),
    E("¿Qué usas para recoger la basura del piso?", ["El recogedor", "recogedor"], [["La olla", "olla"], ["La almohada", "cama"]]),
    E("¿Con qué trapeas el piso?", ["Con el trapeador y el balde", "trapeador"], [["Con la toalla de baño", "toalla"], ["Con la escoba seca", "escoba"]]),
    E("¿Qué haces con los juguetes o cosas tiradas?", ["Los guardo", "guardar"], [["Los piso", "pie"], ["Los escondo bajo la alfombra", "casa"]]),
    E("Después de limpiar con productos, ¿qué haces?", ["Me lavo las manos", "lavar_manos"], [["Me toco los ojos", "ojo"], ["Como sin lavarme", "almorzar"]]),
    E("¿Dónde se guardan los productos de limpieza?", ["En un lugar alto o cerrado, lejos de la comida", "lejia"], [["Junto a la comida", "arroz"], ["En la refrigeradora", "refrigeradora"]], { nv: [2, 3] }),
    E("¿Qué parte de la casa se limpia con escoba?", ["El piso", "barrer"], [["El techo de la cama", "cama"], ["Los platos", "plato"]]),
    E("Se rompió un vaso. ¿Qué haces?", ["No lo toco con la mano y aviso o barro con cuidado", "escoba"], [["Lo recojo con la mano", "mano"], ["Camino descalzo encima", "pie"]]),
    E("¿Qué haces con la cama al levantarte?", ["La tiendo", "cama"], [["La dejo desordenada siempre", "dormir"], ["La mojo", "agua_vida"]])
  ]);
  A.BANCOS.aparatos = (g) => apa(g).concat([
    E("¿Qué se debe hacer con un aparato que no sabes usar?", ["Pedir que me enseñen", "pedir_ayuda"], [["Probar apretando todo", "enchufe"], ["Desarmarlo", "tijeras"]]),
    E("El televisor hace humo. ¿Qué haces?", ["Me alejo y aviso a un adulto", "pedir_ayuda"], [["Le echo agua", "agua_vida"], ["Lo toco", "mano"]], { nv: [2, 3] }),
    E("¿Dónde no debes usar aparatos eléctricos?", ["Cerca del agua o en la ducha", "banarse"], [["En una mesa seca", "mesa"]], { n: 2 }),
    E("¿Qué haces cuando terminas de usar la licuadora?", ["La desenchufo antes de lavarla", "licuadora"], [["La lavo enchufada", "enchufe"]], { n: 2 })
  ]);
})();
