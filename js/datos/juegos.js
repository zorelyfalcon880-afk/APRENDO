/* =====================================================================
   APRENDO · datos/juegos.js
   Bancos de JUEGOS CLÁSICOS. Cada uno se genera con temas variados.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { gen } = A;
  const ids = (lista) => lista.map((id) => ({ img: id, t: A.IMG[id] ? A.IMG[id].alt : id }));

  const TEMAS = {
    animales: ["perro", "gato", "vaca", "gallo", "pato", "oveja", "caballo", "cerdo", "llama", "leon", "rana", "abeja", "mono", "tortuga"],
    frutas: ["manzana", "platano", "naranja", "uva", "sandia", "kiwi", "palta", "choclo", "tomate", "zanahoria"],
    ropa: ["polera", "pantalon", "chompa", "casaca", "zapatillas", "botas", "gorra", "bufanda", "guantes", "paraguas", "short", "vestido"],
    casa: ["jabon", "cepillo", "toalla", "escoba", "olla", "plato", "vaso", "taza", "cama", "silla", "mesa", "reloj", "llaves", "foco"],
    calle: ["bus", "taxi", "mototaxi", "paradero", "pare", "semaforo_verde", "paso_peatonal", "bodega", "mercado", "banco", "farmacia", "colegio"],
    dinero: ["moneda_010", "moneda_020", "moneda_050", "moneda_1", "moneda_2", "moneda_5", "billete_10", "billete_20", "billete_50", "billete_100"]
  };
  const temasDe = (g) => (g === "ninos" ? ["animales", "frutas", "ropa", "casa"] : ["frutas", "ropa", "casa", "calle", "dinero"]);

  A.BANCOS.memoria = (g) => gen(36, (i) => {
    const tema = temasDe(g)[i % temasDe(g).length];
    const set = A.sample(TEMAS[tema], 8);
    return { tipo: "memoria", q: "Juego de memoria: encuentra las parejas iguales.", pares: ids(set), clave: tema + set.join() };
  });

  A.BANCOS.rompecabezas = () => Object.keys(A.ESCENAS).flatMap((escena) => [1, 2, 3].flatMap((nv) => [0, 1].map((k) => ({
    tipo: "rompecabezas", escena, q: "Arma el rompecabezas de " + [0, 4, 9, 16][nv] + " piezas.", nv, clave: escena + nv + k
  }))));

  A.BANCOS.colorear = (g) => Object.keys(A.DIBUJOS).filter((d) => g === "ninos" || d !== "flor" || true)
    .flatMap((dibujo) => Array.from({ length: 6 }, (_, k) => ({ tipo: "colorear", dibujo, q: dibujo === "mandala" ? "Colorea el mandala con los colores que quieras." : "Colorea el dibujo con los colores que quieras.", clave: dibujo + k, nv: dibujo === "mandala" ? [2, 3] : [1, 2, 3] })));

  A.BANCOS.laberinto = () => [1, 2, 3].flatMap((nv) => Array.from({ length: 12 }, (_, k) => ({ tipo: "laberinto", q: "Encuentra el camino hasta la casa.", nv, clave: "l" + nv + k })));

  const OBJ_DIF = { ninos: ["🍎", "⚽", "🐶", "🌻", "🚗", "⭐", "🎈", "🐱", "🌙", "🍌"], otros: ["☕", "🔑", "📱", "🕶️", "📚", "🧢", "🌵", "⏰", "🍞", "✏️"] };
  A.BANCOS.diferencias = (g) => [1, 2, 3].flatMap((nv) => Array.from({ length: 12 }, (_, k) => ({ tipo: "diferencias", objetos: OBJ_DIF[g === "ninos" ? "ninos" : "otros"], q: "Encuentra las " + [0, 3, 4, 5][nv] + " diferencias.", nv, clave: "d" + nv + k })));

  A.BANCOS.simon = () => [1, 2, 3].flatMap((nv) => Array.from({ length: 12 }, (_, k) => ({ tipo: "simon", q: "Simón dice: mira, escucha y repite los colores.", nv, clave: "s" + nv + k })));

  A.BANCOS.atrapar = (g) => {
    const juegos = [
      { nombre: "frutas", nombreUno: "una fruta", objetivos: ids(TEMAS.frutas), otros: ids(["zapatos", "llaves", "lapiz", "silla"]) },
      { nombre: "monedas", nombreUno: "una moneda", objetivos: ids(["moneda_1", "moneda_2", "moneda_5", "moneda_050"]), otros: ids(["piedra", "boton", "pelota"]) },
      { nombre: "animales", nombreUno: "un animal", objetivos: ids(TEMAS.animales), otros: ids(["reloj", "taza", "foco"]) },
      { nombre: "prendas de ropa", nombreUno: "ropa", objetivos: ids(TEMAS.ropa), otros: ids(["manzana", "olla", "llaves"]) }
    ];
    return juegos.flatMap((j) => [1, 2, 3].flatMap((nv) => [0, 1, 2].map((k) => Object.assign({ tipo: "atrapar", q: (nv > 1 ? "Atrapa solo " : "Atrapa ") + j.nombre + ". Tócalos cuando bajen.", nv, clave: j.nombre + nv + k }, j))));
  };

  const CAJAS = {
    frutas: ["Frutas", "manzana", TEMAS.frutas], animales: ["Animales", "perro", TEMAS.animales], ropa: ["Ropa", "polera", TEMAS.ropa],
    aseo: ["Útiles de aseo", "jabon", ["jabon", "cepillo", "pasta", "toalla", "champu", "peine", "papel", "desodorante"]], cocina: ["Cocina", "olla", ["olla", "plato", "vaso", "taza", "cuchillo", "tabla", "hervidor"]],
    escuela: ["Útiles escolares", "lapiz", ["lapiz", "cuaderno", "mochila", "tijeras"]], limpieza: ["Limpieza", "escoba", ["escoba", "recogedor", "trapeador", "balde", "detergente", "tacho"]]
  };
  A.BANCOS.clasificar = (g) => gen(36, () => {
    const claves = Object.keys(CAJAS).filter((k) => g === "ninos" || k !== "escuela");
    const elegidas = A.sample(claves, A.pick([2, 2, 3]));
    const items = elegidas.flatMap((k) => A.sample(CAJAS[k][2], 4).map((id) => ({ img: id, t: A.IMG[id].alt, b: k })));
    return { tipo: "clasificar", q: "Arrastra cada cosa a la caja correcta.", cajas: elegidas.map((k) => ({ id: k, t: CAJAS[k][0], img: CAJAS[k][1] })), items, clave: elegidas.sort().join() + items.map((x) => x.img).join() };
  });
})();
