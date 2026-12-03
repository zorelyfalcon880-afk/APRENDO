/* =====================================================================
   APRENDO · datos/ropa.js
   Bancos de ROPA Y VESTIRSE.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen } = A;

  // id, nombre, parte del cuerpo, climas en que sirve
  const ROPA = [
    ["gorro_lana", "Gorro de lana", "cabeza", ["frio"]], ["gorra", "Gorra", "cabeza", ["calor"]], ["bufanda", "Bufanda", "cuello", ["frio"]],
    ["chompa", "Chompa", "torso", ["frio"]], ["casaca", "Casaca", "torso", ["frio", "lluvia"]], ["impermeable", "Impermeable", "torso", ["lluvia"]],
    ["polera", "Polera", "torso", ["calor"]], ["camisa", "Camisa de manga corta", "torso", ["calor"]], ["pantalon", "Pantalón", "piernas", ["frio", "lluvia"]],
    ["short", "Short", "piernas", ["calor"]], ["falda", "Falda", "piernas", ["calor"]], ["botas", "Botas", "pies", ["lluvia", "frio"]],
    ["zapatillas", "Zapatillas", "pies", ["calor", "frio"]], ["sandalias", "Sandalias", "pies", ["calor"]], ["guantes", "Guantes", "mano", ["frio"]],
    ["paraguas", "Paraguas", "mano", ["lluvia"]]
  ].map(([id, t, slot, climas]) => ({ id, img: id, t, slot, climas }));
  const CLIMA = {
    frio: { txt: "Hace frío", img: "frio", porque: "no abriga. Hace frío.", slots: { 1: ["torso", "piernas"], 2: ["cabeza", "torso", "piernas", "pies"], 3: ["cabeza", "cuello", "torso", "piernas", "pies", "mano"] } },
    calor: { txt: "Hace calor", img: "calor", porque: "da mucho calor. Busca ropa fresca.", slots: { 1: ["torso", "piernas"], 2: ["cabeza", "torso", "piernas", "pies"], 3: ["cabeza", "torso", "piernas", "pies"] } },
    lluvia: { txt: "Está lloviendo", img: "lluvia", porque: "se moja con la lluvia.", slots: { 1: ["torso", "mano"], 2: ["torso", "piernas", "mano"], 3: ["torso", "piernas", "pies", "mano"] } }
  };
  A.BANCOS.vestir = () => [1, 2, 3].flatMap((nv) => gen(12, () => {
    const clima = A.pick(Object.keys(CLIMA)), C = CLIMA[clima], slots = C.slots[nv];
    const buenas = [], malas = [];
    slots.forEach((s) => {
      const ok = ROPA.filter((r) => r.slot === s && r.climas.includes(clima));
      buenas.push(...A.sample(ok, nv === 1 ? 1 : Math.min(2, ok.length)));
    });
    const no = ROPA.filter((r) => !r.climas.includes(clima) && slots.includes(r.slot));
    malas.push(...A.sample(no, [0, 2, 3, 4][nv]));
    const prendas = [...buenas.map((r) => Object.assign({ ok: true }, r)), ...malas.map((r) => Object.assign({ ok: false, porque: r.t + " " + C.porque }, r))];
    return { tipo: "vestir", clima, climaTxt: C.txt, climaImg: C.img, slots, prendas, q: C.txt + ". Viste al muñeco con la ropa correcta.", clave: nv + clima + prendas.map((p) => p.id).sort().join(), nv };
  }));

  /* ---- Ropa según la ocasión ---- */
  const OCASION = {
    dormir: { t: "para dormir", img: "dormir", ropa: [["pijama", "Pijama"], ["pantuflas", "Pantuflas"]] },
    deporte: { t: "para hacer deporte", img: "deporte", ropa: [["buzo", "Buzo deportivo"], ["zapatillas", "Zapatillas"], ["short", "Short"], ["gorra", "Gorra"]] },
    fiesta: { t: "para una fiesta", img: "fiesta", ropa: [["vestido", "Vestido"], ["terno", "Terno"], ["zapatos", "Zapatos de vestir"]] },
    trabajo: { t: "para ir a trabajar", img: "trabajar", ropa: [["uniforme_trabajo", "Uniforme de trabajo"], ["camisa", "Camisa"], ["zapatos", "Zapatos cerrados"]] },
    playa: { t: "para ir a la playa", img: "isla", ropa: [["ropa_bano", "Ropa de baño"], ["sandalias", "Sandalias"], ["lentes_sol", "Lentes de sol"]] },
    lluvia: { t: "cuando llueve", img: "lluvia", ropa: [["paraguas", "Paraguas"], ["impermeable", "Impermeable"], ["botas", "Botas"]] },
    frio: { t: "cuando hace frío", img: "frio", ropa: [["chompa", "Chompa"], ["bufanda", "Bufanda"], ["gorro_lana", "Gorro de lana"], ["guantes", "Guantes"]] }
  };
  A.BANCOS.ocasion = (g) => {
    const claves = Object.keys(OCASION).filter((k) => g !== "ninos" || k !== "trabajo");
    const out = [];
    claves.forEach((k) => OCASION[k].ropa.forEach(([id, t]) => {
      const otras = claves.filter((x) => x !== k).flatMap((x) => OCASION[x].ropa).filter(([i]) => !OCASION[k].ropa.some(([j]) => j === i));
      out.push(E("¿Qué ropa usas " + OCASION[k].t + "?", [t, id], A.sample(otras, 3).map(([i, tt]) => [tt, i]), { img: OCASION[k].img, pista: "Piensa qué ropa es cómoda " + OCASION[k].t + "." }));
    }));
    out.push(...gen(10, () => {
      const [a, b] = A.sample(claves, 2);
      return { tipo: "clasificar", q: "Pon cada prenda en su caja.", cajas: [a, b].map((k) => ({ id: k, t: A.cap(OCASION[k].t), img: OCASION[k].img })),
        items: [a, b].flatMap((k) => OCASION[k].ropa.map(([id, t]) => ({ t, img: id, b: k }))).filter((x, i, arr) => arr.findIndex((y) => y.img === x.img) === i), clave: [a, b].sort().join(), nv: [2, 3] };
    }));
    if (g === "adultos" || g === "adol") out.push(
      E("Tienes una entrevista de trabajo. ¿Qué te pones?", ["Ropa limpia y ordenada", "camisa"], [["Pijama", "pijama"], ["Ropa de baño", "ropa_bano"]], { img: "entrevista" }),
      E("Tu ropa está manchada y vas a salir. ¿Qué haces?", ["Me cambio por ropa limpia", "lavar_ropa"], [["Salgo así", "triste"], ["Me pongo perfume encima", "desodorante"]]),
      E("Hace calor y vas a caminar mucho. ¿Qué zapatos usas?", ["Zapatillas cómodas", "zapatillas"], [["Pantuflas", "pantuflas"], ["Botas de lluvia", "botas"]]));
    return out;
  };

  /* ---- Emparejar prendas y calcetines ---- */
  const PARES = [["calcetin_azul", "Calcetín azul"], ["calcetin_rayas", "Calcetín de rayas"], ["calcetin_puntos", "Calcetín de puntos"], ["calcetin_verde", "Calcetín verde"],
    ["guantes", "Guante"], ["zapatos", "Zapato"], ["zapatillas", "Zapatilla"], ["sandalias", "Sandalia"], ["botas", "Bota"], ["pantuflas", "Pantufla"]];
  A.BANCOS.pares = () => [
    ...gen(26, () => { const set = A.sample(PARES, 5); return { tipo: "unir", q: "Une cada prenda con su pareja igual.", pares: set.map(([id, t]) => ({ a: { img: id, t }, b: { img: id, t } })), clave: set.map((x) => x[0]).sort().join(), ayuda: "Toca una prenda y luego la que es igual." }; }),
    ...gen(10, () => { const set = A.sample(PARES.slice(0, 4).concat(PARES.slice(5)), 4); return { tipo: "memoria", q: "Juego de memoria: encuentra las parejas de ropa.", pares: set.map(([id, t]) => ({ img: id, t })), cant: set.length, clave: "m" + set.map((x) => x[0]).sort().join(), nv: [2, 3] }; })
  ];

  /* ---- Pasos para vestirse; botones, cierres y cordones ---- */
  A.BANCOS.pasos_vestir = () => [
    O("Ordena: me visto en la mañana.", [["Me quito la pijama", "pijama"], ["Me pongo la polera", "polera"], ["Me pongo el pantalón", "pantalon"], ["Me pongo los calcetines", "calcetines"], ["Me pongo las zapatillas", "zapatillas"]], { nv: [2, 3] }),
    O("Ordena: me visto.", [["Me pongo la polera", "polera"], ["Me pongo los calcetines", "calcetines"], ["Me pongo las zapatillas", "zapatillas"]], { nv: 1 }),
    O("Ordena: me pongo los zapatos.", [["Me pongo los calcetines", "calcetines"], ["Me pongo los zapatos", "zapatos"], ["Me amarro los cordones", "cordones"]], { nv: 1 }),
    O("Ordena: me abrigo para salir.", [["Me pongo la chompa", "chompa"], ["Me pongo la casaca", "casaca"], ["Me pongo la bufanda", "bufanda"], ["Me pongo el gorro", "gorro_lana"]], { nv: [2, 3] }),
    O("Ordena: abotono mi camisa.", [["Junto los dos lados de la camisa", "camisa"], ["Meto el botón de abajo en su ojal", "boton"], ["Sigo botón por botón hacia arriba", "boton"], ["Reviso que no sobre ningún botón", "mirar"]], { nv: [2, 3] }),
    O("Ordena: cierro mi casaca.", [["Junto las dos partes del cierre abajo", "cierre"], ["Meto la punta en el carrito del cierre", "cierre"], ["Sostengo abajo y subo el cierre", "casaca"]], { nv: [1, 2] }),
    O("Ordena: amarro mis cordones.", [["Cruzo los dos cordones", "cordones"], ["Paso uno por debajo y jalo", "cordones"], ["Hago una oreja con un cordón", "cordones"], ["Doy la vuelta con el otro cordón", "cordones"], ["Lo paso por el hueco y jalo las dos orejas", "zapatillas"]], { nv: 3 }),
    O("Ordena: me desvisto para dormir.", [["Me quito los zapatos", "zapatos"], ["Me quito la ropa del día", "polera"], ["Me pongo la pijama", "pijama"], ["Me acuesto a dormir", "dormir"]], { nv: [1, 2] }),
    E("¿Qué va primero?", ["Los calcetines", "calcetines"], [["Los zapatos", "zapatos"]], { n: 2, nv: 1 }),
    E("¿Qué va primero?", ["La polera", "polera"], [["La casaca", "casaca"]], { n: 2, nv: 1 }),
    E("¿Qué va primero?", ["La chompa", "chompa"], [["La bufanda encima de todo", "bufanda"]], { n: 2, nv: 1 }),
    E("¿Qué necesitas para cerrar tu casaca?", ["Subir el cierre", "cierre"], [["Amarrar los cordones", "cordones"], ["Abotonar la falda", "falda"]]),
    E("¿Qué tiene cordones?", ["Las zapatillas", "zapatillas"], [["Las sandalias", "sandalias"], ["La bufanda", "bufanda"]]),
    E("¿Qué tiene botones?", ["La camisa", "camisa"], [["La polera", "polera"], ["Los calcetines", "calcetines"]]),
    E("Tus cordones están sueltos. ¿Qué haces?", ["Me detengo y los amarro", "cordones"], [["Sigo corriendo", "deporte"], ["Los piso", "zapatillas"]]),
    E("Te pusiste la polera al revés (la etiqueta está adelante). ¿Qué haces?", ["Me la quito y me la pongo bien", "polera"], [["Salgo así", "triste"], ["Me pongo otra encima", "casaca"]], { nv: [2, 3] }),
    E("Abotonaste mal tu camisa y sobra un botón. ¿Qué haces?", ["Desabotono y empiezo otra vez desde abajo", "boton"], [["Lo dejo así", "camisa"], ["Corto el botón", "tijeras"]], { nv: [2, 3] }),
    E("¿Qué te pones en los pies antes de las zapatillas?", ["Calcetines", "calcetines"], [["Guantes", "guantes"], ["Una gorra", "gorra"]]),
    E("¿En qué parte del cuerpo va la bufanda?", ["En el cuello", "bufanda"], [["En los pies", "pie"], ["En las manos", "mano"]]),
    E("¿En qué parte del cuerpo van los guantes?", ["En las manos", "guantes"], [["En la cabeza", "gorro_lana"], ["En los pies", "pie"]]),
    E("¿En qué parte del cuerpo va el gorro?", ["En la cabeza", "gorro_lana"], [["En el cuello", "bufanda"], ["En las piernas", "pantalon"]]),
    E("¿Dónde va el pantalón?", ["En las piernas", "pantalon"], [["En los brazos", "mano"], ["En la cabeza", "gorra"]]),
    E("¿Qué ropa te pones para dormir?", ["Pijama", "pijama"], [["Terno", "terno"], ["Uniforme", "uniforme_trabajo"]]),
    E("Hace mucho sol. ¿Qué te pones en la cabeza?", ["Una gorra", "gorra"], [["Un gorro de lana", "gorro_lana"], ["Una bufanda", "bufanda"]]),
    E("¿Qué prenda te protege de la lluvia?", ["Impermeable", "impermeable"], [["Short", "short"], ["Sandalias", "sandalias"]]),
    E("Sales de la ducha. ¿Qué haces antes de vestirte?", ["Me seco con la toalla", "toalla"], [["Me visto mojado", "lluvia"], ["Me pongo los zapatos primero", "zapatos"]]),
    E("¿Cuántos calcetines usas al mismo tiempo?", ["Dos, uno en cada pie", "calcetines"], [["Uno", "calcetin_azul"], ["Cuatro", "calcetin_rayas"]]),
    E("Tu ropa está sucia. ¿Dónde la pones?", ["En la canasta de ropa sucia", "carrito"], [["En el ropero con la limpia", "ropero"], ["En la cama", "cama"]]),
    E("¿Qué se usa para amarrar las zapatillas?", ["Los cordones", "cordones"], [["Los botones", "boton"], ["El cierre", "cierre"]]),
    E("¿Qué ropa no necesitas cuando hace calor?", ["La bufanda", "bufanda"], [["La polera", "polera"], ["El short", "short"]], { nv: [2, 3] })
  ];

  /* ---- Lavar y guardar la ropa ---- */
  A.BANCOS.lavar_ropa = () => [
    O("Ordena: lavo la ropa.", [["Separo la ropa blanca y la de color", "separar"], ["Lavo con agua y detergente", "detergente"], ["Enjuago la ropa", "enjuagar"], ["Tiendo la ropa", "tender"], ["Doblo y guardo la ropa seca", "doblar"]], { nv: [2, 3] }),
    O("Ordena: lavo la ropa.", [["Lavo con agua y detergente", "detergente"], ["Tiendo la ropa", "tender"], ["Guardo la ropa seca", "ropero"]], { nv: 1 }),
    O("Ordena: uso la lavadora (con ayuda).", [["Pongo la ropa dentro", "lavadora"], ["Echo el detergente", "detergente"], ["Elijo el programa y presiono iniciar", "lavadora"], ["Saco la ropa cuando termina", "tender"]], { nv: [2, 3] }),
    O("Ordena: guardo la ropa.", [["Recojo la ropa seca", "tender"], ["La doblo", "doblar"], ["La guardo en el ropero", "ropero"]], { nv: [1, 2] }),
    O("Ordena: plancho una camisa (con ayuda).", [["Pido permiso y ayuda", "pedir_ayuda"], ["Enchufo la plancha lejos del agua", "plancha"], ["Plancho despacio", "camisa"], ["Desenchufo la plancha", "enchufe"], ["Dejo que se enfríe", "esperar"]], { nv: 3 }),
    { tipo: "clasificar", q: "Separa la ropa: blanca y de color.", cajas: [{ id: "b", t: "Ropa blanca", img: "polera" }, { id: "c", t: "Ropa de color", img: "chompa" }],
      items: [["Polera blanca", "b"], ["Calcetines blancos", "b"], ["Camisa blanca", "b"], ["Toalla blanca", "b"], ["Chompa roja", "c"], ["Pantalón azul", "c"], ["Falda verde", "c"], ["Polera negra", "c"]].map(([t, b]) => ({ t, b, img: b === "b" ? "polera" : "chompa" })) },
    { tipo: "clasificar", q: "¿Ropa sucia o ropa limpia?", cajas: [{ id: "s", t: "Para lavar", img: "lavar_ropa" }, { id: "l", t: "Para guardar", img: "ropero" }],
      items: [["Polera con manchas", "s"], ["Calcetines usados", "s"], ["Pantalón con barro", "s"], ["Toalla mojada y con olor", "s"], ["Camisa limpia y doblada", "l"], ["Chompa limpia", "l"], ["Pijama recién lavada", "l"], ["Short limpio y seco", "l"]].map(([t, b]) => ({ t, b })) },
    { tipo: "clasificar", q: "¿Dónde guardo cada cosa?", cajas: [{ id: "c", t: "Colgar en gancho", img: "gancho" }, { id: "d", t: "Doblar en el cajón", img: "doblar" }, { id: "z", t: "Zapatera", img: "zapatos" }],
      items: [["Camisa", "c", "camisa"], ["Vestido", "c", "vestido"], ["Casaca", "c", "casaca"], ["Calcetines", "d", "calcetines"], ["Polera", "d", "polera"], ["Pijama", "d", "pijama"], ["Zapatos", "z", "zapatos"], ["Zapatillas", "z", "zapatillas"]].map(([t, b, img]) => ({ t, b, img })), nv: [2, 3] },
    E("¿Qué usas para lavar la ropa?", ["Detergente", "detergente"], [["Aceite", "aceite"], ["Azúcar", "azucar"]]),
    E("¿Dónde se seca la ropa?", ["En el tendedero", "tendedero"], [["En la refrigeradora", "refrigeradora"], ["Dentro del ropero mojada", "ropero"]]),
    E("¿Por qué separamos la ropa blanca?", ["Para que no se manche de color", "separar"], [["Porque pesa más", "balde"], ["Para jugar", "jugar"]], { nv: [2, 3] }),
    E("La ropa está mojada todavía. ¿La guardas?", ["No, espero a que seque", "esperar"], [["Sí, mojada", "ropero"]], { n: 2 }),
    E("¿Qué haces con la ropa seca?", ["La doblo y la guardo", "doblar"], [["La dejo en el piso", "barrer"], ["La vuelvo a mojar", "agua_vida"]]),
    E("¿Dónde cuelgas una camisa?", ["En un gancho", "gancho"], [["En el tacho", "tacho"], ["En la olla", "olla"]]),
    E("La plancha está caliente. ¿Qué haces?", ["No la toco y la dejo enfriar", "plancha"], [["La toco con la mano", "mano"], ["La pongo en la cama", "cama"]]),
    E("La etiqueta de la ropa dice cómo lavarla. ¿Qué haces?", ["La leo o pido que me la lean", "leer"], [["La corto sin leer", "tijeras"], ["La ignoro siempre", "no"]], { nv: [2, 3] }),
    E("¿Qué es la lejía?", ["Un limpiador fuerte. Se usa con cuidado y con ayuda", "lejia"], [["Una bebida", "agua"], ["Un jabón para las manos", "jabon"]], { nv: [2, 3] }),
    E("¿Cuánto detergente usas?", ["Lo que dice el paquete", "detergente"], [["Todo el paquete", "bolsa"], ["Nada", "no"]], { nv: [2, 3] }),
    E("¿Dónde va la ropa sucia?", ["En la canasta de ropa sucia", "carrito"], [["Debajo de la cama", "cama"], ["En la mesa", "mesa"]]),
    E("Tu ropa favorita tiene una mancha. ¿Qué haces?", ["La pongo para lavar", "lavar_ropa"], [["La boto", "tacho"], ["La guardo sucia", "ropero"]]),
    E("¿Qué se pone en el gancho del tendedero?", ["Ropa mojada para secar", "tender"], [["Zapatos sucios", "zapatos"], ["Platos", "plato"]]),
    E("¿Con qué se dobla la ropa?", ["Con las manos, con cuidado", "doblar"], [["Con los pies", "pie"], ["Con la escoba", "escoba"]]),
    E("Se acabó el detergente. ¿Qué haces?", ["Lo anoto en la lista de compras", "escribir"], [["Lavo con aceite", "aceite"], ["Uso lejía sola", "lejia"]], { nv: [2, 3] })
  ];
})();

/* ---- Ampliación: ocasión y lavar ropa ---- */
(function () {
  "use strict";
  const A = window.A, { E, O } = A;
  const oc = A.BANCOS.ocasion, lav = A.BANCOS.lavar_ropa;
  A.BANCOS.ocasion = (g) => oc(g).concat([
    E("Vas a la playa. ¿Qué no llevas?", ["Gorro de lana y bufanda", "bufanda"], [["Ropa de baño", "ropa_bano"]], { n: 2 }),
    E("Vas a jugar fútbol. ¿Qué zapatos usas?", ["Zapatillas", "zapatillas"], [["Pantuflas", "pantuflas"], ["Zapatos de fiesta", "zapatos"]]),
    E("Es hora de dormir. ¿Qué te pones?", ["Pijama", "pijama"], [["Casaca", "casaca"], ["Botas", "botas"]]),
    E("Hay un cumpleaños elegante. ¿Qué ropa usas?", ["Ropa de fiesta limpia", "vestido"], [["Ropa de dormir", "pijama"], ["Ropa sucia de jugar", "short"]])
  ]);
  A.BANCOS.lavar_ropa = (g) => lav(g).concat([
    O("Ordena: tiendo la ropa.", [["Saco la ropa del balde", "balde"], ["La sacudo", "polera"], ["La cuelgo con ganchos", "tender"], ["Espero que seque", "esperar"]], { nv: [1, 2] }),
    O("Ordena: doblo una polera.", [["La pongo estirada en la mesa", "polera"], ["Doblo las mangas hacia atrás", "doblar"], ["La doblo por la mitad", "doblar"], ["La guardo en el cajón", "ropero"]], { nv: [2, 3] }),
    E("¿Dónde guardas los calcetines?", ["En un cajón", "calcetines"], [["En la cocina", "cocina_lugar"], ["En la mochila sucia", "mochila"]]),
    E("¿Qué ropa no se lava con la blanca?", ["La de color fuerte", "chompa"], [["Otra ropa blanca", "polera"]], { n: 2, nv: [2, 3] }),
    E("La ropa huele a humedad. ¿Qué pasó?", ["No secó bien", "tender"], [["Está nueva", "regalo"], ["Está planchada", "plancha"]], { nv: [2, 3] }),
    E("¿Dónde se pone el detergente?", ["En el agua o en la lavadora", "lavadora"], [["En la comida", "olla"], ["En el cabello", "champu"]]),
    E("¿Qué se usa para colgar ropa en el ropero?", ["Ganchos", "gancho"], [["Clavos", "tijeras"], ["Cordones", "cordones"]]),
    E("Terminaste de doblar la ropa. ¿Qué sigue?", ["Guardarla en su lugar", "guardar"], [["Tirarla al piso", "barrer"], ["Mojarla", "agua_vida"]])
  ]);
})();
