/* =====================================================================
   APRENDO · datos/descubro.js
   Bancos para DESCUBRIR: cuerpo, sentidos, animales, colores y formas,
   emociones y naturaleza.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen, el } = A;

  /* ---- Mi cuerpo ---- */
  A.BANCOS.cuerpo = () => [
    { tipo: "cuerpo", modo: "explorar", q: "Toca cada círculo para conocer tu cuerpo.", partes: ["cabeza", "ojos", "boca", "pecho", "manos", "piernas", "pies"], nv: 1, clave: "e1" },
    { tipo: "cuerpo", modo: "explorar", q: "Toca cada círculo para conocer tu cuerpo.", nv: [2, 3], clave: "e2" },
    ...Object.keys(A.PARTES).map((k) => ({ tipo: "cuerpo", modo: "tocar", parte: k, q: "Toca: " + A.PARTES[k][0].toLowerCase(), clave: "t" + k })),
    ...[["¿Con qué parte del cuerpo caminamos?", ["Pies y piernas", "pie"], [["Orejas", "oido"], ["Nariz", "nariz"]]], ["¿Con qué agarramos las cosas?", ["Manos", "mano"], [["Pies", "pie"], ["Ojos", "ojo"]]],
      ["¿Con qué vemos?", ["Ojos", "ojo"], [["Manos", "mano"], ["Lengua", "lengua"]]], ["¿Con qué escuchamos?", ["Orejas", "oido"], [["Pies", "pie"], ["Nariz", "nariz"]]], ["¿Con qué olemos?", ["Nariz", "nariz"], [["Manos", "mano"], ["Ojos", "ojo"]]],
      ["¿Con qué comemos?", ["Boca", "lengua"], [["Orejas", "oido"], ["Pies", "pie"]]]].map(([q, ok, m]) => E(q, ok, m)),
    ...[["cerebro", "Cerebro", "Nos ayuda a pensar y recordar."], ["corazon", "Corazón", "Mueve la sangre por todo el cuerpo."], ["pulmones", "Pulmones", "Nos ayudan a respirar."], ["estomago", "Estómago", "Ayuda a digerir la comida."], ["huesos", "Huesos", "Sostienen nuestro cuerpo."]]
      .flatMap(([img, t, d], i, arr) => {
        const otros = arr.filter((x) => x[0] !== img);
        return [E("¿Qué órgano " + d.toLowerCase().replace(/\.$/, "").replace(/^nos ayuda(n)? a /, "nos ayuda a ") + "?", [t, img], A.sample(otros, 2).map((o) => [o[1], o[0]]), { nv: [2, 3] }),
          E("¿Para qué sirve " + (t.endsWith("s") ? "los " : "el ") + t.toLowerCase() + "?", d, A.sample(otros, 2).map((o) => o[2]), { img, nv: [2, 3] })];
      }),
    { tipo: "explorar", q: "Toca cada órgano para conocerlo. Son dibujos para aprender.", items: [["cerebro", "Cerebro", "Está en la cabeza. Nos ayuda a pensar."], ["corazon", "Corazón", "Está en el pecho. Late y mueve la sangre."], ["pulmones", "Pulmones", "Están en el pecho. Nos ayudan a respirar."], ["estomago", "Estómago", "Está en la barriga. Recibe la comida."], ["huesos", "Huesos", "Están dentro del cuerpo. Nos sostienen."]].map(([img, t, info]) => ({ img, t, info })), nv: [2, 3], clave: "org" }
  ];

  /* ---- Los cinco sentidos ---- */
  const S = { vista: ["Vista", "ojo"], oido: ["Oído", "oido"], olfato: ["Olfato", "nariz"], gusto: ["Gusto", "lengua"], tacto: ["Tacto", "mano"] };
  const USOS = [["Escuchar música", "oido", "escuchar"], ["Ver los colores", "vista", "ojo"], ["Oler una flor", "olfato", "flor"], ["Probar un helado", "gusto", "helado"], ["Sentir el agua fría", "tacto", "agua_vida"],
    ["Escuchar el timbre", "oido", "bus"], ["Leer un cuento", "vista", "leer"], ["Oler el pan recién hecho", "olfato", "pan"], ["Saborear una naranja", "gusto", "naranja"], ["Tocar una pelota suave", "tacto", "pelota"],
    ["Oír a un perro ladrar", "oido", "perro"], ["Mirar el semáforo", "vista", "semaforo_verde"], ["Oler el humo", "olfato", "incendio"], ["Saber si la sopa está salada", "gusto", "olla"], ["Sentir si la plancha está caliente (¡sin tocarla!)", "tacto", "plancha"],
    ["Ver la televisión", "vista", "televisor"], ["Escuchar a la profesora", "oido", "profesora"], ["Sentir el abrazo de mamá", "tacto", "abrazo"], ["Probar el azúcar", "gusto", "azucar"], ["Oler la basura", "olfato", "tacho"]];
  A.BANCOS.sentidos = () => [
    { tipo: "explorar", q: "Toca cada sentido para conocerlo.", items: [["vista", "Con los ojos vemos."], ["oido", "Con las orejas escuchamos."], ["olfato", "Con la nariz olemos."], ["gusto", "Con la lengua sentimos los sabores."], ["tacto", "Con la piel sentimos frío, calor y texturas."]].map(([k, info]) => ({ t: S[k][0], img: S[k][1], info })), nv: [1, 2], clave: "exp" },
    ...USOS.map(([t, s, img]) => E(t + ". ¿Qué sentido usas?", S[s], Object.keys(S).filter((x) => x !== s).map((x) => S[x]), { img, voz: t + ". ¿Qué sentido usas?", clave: t })),
    ...gen(10, () => { const ks = A.sample(Object.keys(S), 2); const its = USOS.filter((u) => ks.includes(u[1])); return { tipo: "clasificar", q: "¿Qué sentido usas? Pon cada cosa en su caja.", cajas: ks.map((k) => ({ id: k, t: S[k][0], img: S[k][1] })), items: its.map(([t, b, img]) => ({ t, b, img })), clave: ks.sort().join(), nv: [2, 3] }; })
  ];

  /* ---- Animales y sus sonidos ---- */
  const AN = [["perro", "Perro", "guau guau", "casa"], ["gato", "Gato", "miau", "casa"], ["vaca", "Vaca", "muuu", "granja"], ["gallo", "Gallo", "kikiriki", "granja"], ["pato", "Pato", "cuac cuac", "granja"], ["oveja", "Oveja", "beee", "granja"],
    ["caballo", "Caballo", "relincha: jiii", "granja"], ["cerdo", "Chancho", "oinc oinc", "granja"], ["pajaro", "Pájaro", "pío pío", "aire"], ["leon", "León", "ruge: grrr", "selva"], ["rana", "Rana", "croac", "agua"], ["abeja", "Abeja", "bzzz", "aire"],
    ["burro", "Burro", "rebuzna: ija ija", "granja"], ["llama", "Llama", "hace un sonido suave: mmm", "granja"], ["mono", "Mono", "uh uh ah ah", "selva"], ["pez", "Pez", "no hace sonido", "agua"]];
  A.BANCOS.animales = () => [
    { tipo: "explorar", q: "Toca cada animal para escucharlo.", items: AN.slice(0, 8).map(([img, t, s]) => ({ img, t, info: "El " + t.toLowerCase() + " hace " + s + ".", voz: t + ". Hace " + s })), nv: [1, 2], clave: "e1" },
    { tipo: "explorar", q: "Toca cada animal para escucharlo.", items: AN.slice(8).map(([img, t, s]) => ({ img, t, info: "El " + t.toLowerCase() + " " + (s.startsWith("no") ? s : "hace " + s) + ".", voz: t + ". " + s })), nv: [1, 2], clave: "e2" },
    ...AN.filter((a) => !a[2].startsWith("no")).map(([img, t, s]) => E("¿Quién hace «" + s.replace(/^.*: /, "") + "»?", [t, img], A.sample(AN.filter((x) => x[0] !== img), 3).map((x) => [x[1], x[0]]), { voz: "¿Quién hace " + s.replace(/^.*: /, "") + "?", clave: "s" + img })),
    ...AN.map(([img, t]) => E("¿Qué animal es?", t, A.sample(AN.filter((x) => x[0] !== img), 3).map((x) => x[1]), { img, nv: [1, 2], clave: "q" + img })),
    ...gen(8, () => { const zonas = A.sample([["granja", "En la granja", "vaca"], ["casa", "En la casa", "casa"], ["agua", "En el agua", "pez"], ["selva", "En la selva", "leon"]], 2); const its = AN.filter((a) => zonas.some((z) => z[0] === a[3]));
      return { tipo: "clasificar", q: "¿Dónde vive cada animal?", cajas: zonas.map(([id, t, img]) => ({ id, t, img })), items: its.map(([img, t, , b]) => ({ t, img, b })), clave: zonas.map((z) => z[0]).sort().join(), nv: [2, 3] }; })
  ];

  /* ---- Colores y formas ---- */
  const COL = [["rojo", "#d32f2f"], ["azul", "#1e66c8"], ["amarillo", "#f6c90e"], ["verde", "#2e9d4f"], ["naranja", "#f57c00"], ["morado", "#7b3fa0"], ["rosado", "#f06292"], ["marrón", "#795548"], ["negro", "#1d1d1d"], ["blanco", "#ffffff"]];
  const muestra = (c) => () => el("span", { class: "muestra-color", style: { background: c }, "aria-hidden": "true" });
  const FOR = { "círculo": "<circle cx='50' cy='50' r='42'/>", "cuadrado": "<rect x='10' y='10' width='80' height='80'/>", "triángulo": "<polygon points='50,8 94,90 6,90'/>", "rectángulo": "<rect x='4' y='26' width='92' height='48'/>", "estrella": "<polygon points='50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38'/>", "corazón": "<path d='M50 88 C10 60 5 30 25 18 C40 9 50 22 50 28 C50 22 60 9 75 18 C95 30 90 60 50 88Z'/>", "óvalo": "<ellipse cx='50' cy='50' rx='45' ry='30'/>" };
  const forma = (f, color = "#2a7fc0") => () => { const s = el("span", { class: "forma", "aria-hidden": "true" }); s.innerHTML = `<svg viewBox='0 0 100 100' width='90' height='90'><g fill='${color}' stroke='#1d2b38' stroke-width='3'>${FOR[f]}</g></svg>`; return s; };
  A.BANCOS.colores_formas = () => [
    ...COL.map(([n, c], i) => E("Toca el color " + n, { t: n, vis: muestra(c) }, COL.filter((x) => x[0] !== n).map(([n2, c2]) => ({ t: n2, vis: muestra(c2) })), { nv: i < 5 ? [1, 2] : [2, 3], clave: "c" + n })),
    ...COL.map(([n, c]) => E("¿De qué color es?", n, A.sample(COL.filter((x) => x[0] !== n), 3).map((x) => x[0]), { vis: muestra(c), nv: [2, 3], clave: "q" + n })),
    ...Object.keys(FOR).map((f, i) => E("Toca el " + f, { t: f, vis: forma(f) }, Object.keys(FOR).filter((x) => x !== f).map((x) => ({ t: x, vis: forma(x) })), { nv: i < 4 ? [1, 2] : [2, 3], clave: "f" + f })),
    ...[["¿Qué forma tiene una pelota?", "círculo", "pelota"], ["¿Qué forma tiene un reloj?", "círculo", "reloj"], ["¿Qué forma tiene una ventana?", "cuadrado", "casa"], ["¿Qué forma tiene un billete?", "rectángulo", "billete_10"], ["¿Qué forma tiene la señal de peligro?", "triángulo", "peligro"], ["¿Qué forma tiene un huevo?", "óvalo", "huevo"]]
      .map(([q, f, img]) => E(q, { t: f, vis: forma(f) }, A.sample(Object.keys(FOR).filter((x) => x !== f), 2).map((x) => ({ t: x, vis: forma(x) })), { img, nv: [2, 3] })),
    ...gen(8, () => { const [a, b] = A.sample(COL.slice(0, 6), 2); return { tipo: "clasificar", q: "Separa por color.", cajas: [a, b].map(([n, c]) => ({ id: n, t: A.cap(n) })), items: Array.from({ length: 8 }, (_, i) => { const [n, c] = i % 2 ? a : b; const f = A.pick(Object.keys(FOR)); return { t: f + " " + n, vis: forma(f, c), b: n }; }), clave: a[0] + b[0], nv: [2, 3] }; })
  ];

  /* ---- Emociones ---- */
  const EMO = [["feliz", "Feliz"], ["triste", "Triste"], ["enojado", "Enojado"], ["asustado", "Asustado"], ["sorprendido", "Sorprendido"], ["tranquilo", "Tranquilo"], ["cansado", "Cansado"], ["nervioso", "Nervioso"]];
  const SIT = { ninos: [["Te regalan un juguete", "feliz"], ["Se rompió tu juguete favorito", "triste"], ["Un niño te quita tu lápiz", "enojado"], ["Escuchas un trueno fuerte", "asustado"], ["Te hacen una fiesta sorpresa", "sorprendido"], ["Corriste mucho en el recreo", "cansado"], ["Estás en tu cama escuchando música suave", "tranquilo"], ["Tu perro está enfermo", "triste"], ["Vas a cantar delante de todos", "nervioso"], ["Juegas con tus amigos", "feliz"]],
    adol: [["Aprobaste un examen difícil", "feliz"], ["Tu amigo se mudó lejos", "triste"], ["Alguien se burla de ti", "enojado"], ["Ves una película de miedo", "asustado"], ["Te dan una noticia que no esperabas", "sorprendido"], ["Tienes una presentación mañana", "nervioso"], ["Terminaste un partido largo", "cansado"], ["Escuchas tu música favorita", "tranquilo"], ["Tu equipo ganó", "feliz"], ["No te invitaron a una fiesta", "triste"]],
    adultos: [["Recibiste tu primer sueldo", "feliz"], ["Se enfermó alguien de tu familia", "triste"], ["Alguien se metió en la cola", "enojado"], ["Escuchas un ruido fuerte en la noche", "asustado"], ["Te llaman para una entrevista de trabajo", "nervioso"], ["Trabajaste todo el día", "cansado"], ["Te sientas a descansar con un té", "tranquilo"], ["Te dicen que hiciste un buen trabajo", "feliz"], ["Pierdes tu bus", "enojado"], ["Te encuentras con un amigo que no veías hace años", "sorprendido"]] };
  A.BANCOS.emociones = (g) => [
    { tipo: "explorar", q: "Toca cada cara para conocer la emoción.", items: EMO.map(([img, t]) => ({ img, t, info: "Esta cara está " + t.toLowerCase() + "." })), nv: [1, 2], clave: "exp" },
    ...EMO.map(([img, t]) => E("¿Cómo se siente?", [t, img], A.sample(EMO.filter((x) => x[0] !== img), 3).map(([i, tt]) => [tt, i]), { img, nv: [1, 2], clave: "c" + img })),
    ...(SIT[g] || SIT.ninos).map(([s, e]) => E(s + ". ¿Cómo te sientes?", [EMO.find((x) => x[0] === e)[1], e], A.sample(EMO.filter((x) => x[0] !== e), 3).map(([i, tt]) => [tt, i]), { vis: () => el("p", { class: "situacion" }, s), clave: s })),
    ...[["Estás muy enojado. ¿Qué puedes hacer?", ["Respirar hondo y contar hasta 10", "tranquilo"], [["Golpear a alguien", "enojado"], ["Romper cosas", "peligro_pic"]]],
      ["Estás triste. ¿Qué puedes hacer?", ["Hablar con alguien de confianza", "hablar"], [["Quedarme solo sin decir nada siempre", "triste"], ["Gritarle a todos", "enojado"]]],
      ["Tienes miedo. ¿Qué puedes hacer?", ["Contarle a un adulto de confianza", "pedir_ayuda"], [["Esconderlo y no decir nada", "asustado"]]],
      ["Estás nervioso. ¿Qué te ayuda?", ["Respirar despacio", "tranquilo"], [["Correr sin mirar", "deporte"]]],
      ["Un amigo está triste. ¿Qué puedes hacer?", ["Preguntarle cómo está y escucharlo", "escuchar"], [["Burlarme", "enojado"]]],
      ["Estás feliz. ¿Cómo lo puedes mostrar?", ["Sonreír y compartirlo", "feliz"], [["Esconderme", "avergonzado"]]]].map(([q, ok, m]) => E(q, ok, m, { nv: [2, 3] })),
    ...gen(8, () => { const ks = A.sample(EMO.slice(0, 4), 2); const its = (SIT[g] || SIT.ninos).filter((x) => ks.some((k) => k[0] === x[1])); if (its.length < 2) return null;
      return { tipo: "clasificar", q: "¿Qué emoción sientes en cada caso?", cajas: ks.map(([id, t]) => ({ id, t, img: id })), items: its.map(([t, b]) => ({ t, b })), clave: ks.map((k) => k[0]).sort().join(), nv: [2, 3] }; })
  ];

  /* ---- Naturaleza ---- */
  A.BANCOS.naturaleza = () => [
    O("Ordena: así crece una planta.", [["Semilla", "semilla"], ["Brote", "brote"], ["Planta joven", "planta"], ["Planta con flor", "flor"]], { nv: [1, 2, 3] }),
    O("Ordena: siembro una semilla.", [["Pongo tierra en la maceta", "planta"], ["Pongo la semilla", "semilla"], ["La cubro con tierra", "planta"], ["La riego con agua", "agua_vida"], ["La pongo cerca de la luz", "sol_cielo"]], { nv: [2, 3] }),
    ...A.bienMal([["Perro", "perro", true], ["Árbol", "arbol", true], ["Flor", "flor", true], ["Pez", "pez", true], ["Mariposa", "mariposa", true], ["Persona", "nino", true], ["Llama", "llama", true],
      ["Piedra", "piedra", false], ["Silla", "silla", false], ["Pelota", "pelota", false], ["Reloj", "reloj", false], ["Mesa", "mesa", false]], ["Ser vivo", "brote"], ["No vivo", "piedra"], "¿Es un ser vivo?"),
    E("¿Qué necesita una planta para crecer?", ["Agua, luz y tierra", "planta"], [["Juguetes", "pelota"], ["Oscuridad", "noche"]]),
    E("¿Qué sale primero de una semilla?", ["Un brote", "brote"], [["Una fruta", "manzana"], ["Un árbol grande", "arbol"]]),
    E("¿Cuándo vemos el sol?", ["De día", "sol_cielo"], [["De noche", "luna"]], { n: 2 }),
    E("¿Cuándo vemos la luna?", ["De noche", "luna"], [["Al mediodía", "sol_cielo"]], { n: 2 }),
    E("¿Qué cae de las nubes cuando llueve?", ["Agua", "lluvia"], [["Arena", "piedra"], ["Leche", "leche"]]),
    E("¿Dónde ponemos la basura para cuidar la naturaleza?", ["En el tacho", "tacho"], [["En el río", "agua_vida"], ["En el parque", "parque"]]),
    E("¿Qué animal hace la miel?", ["La abeja", "abeja"], [["El perro", "perro"], ["El pez", "pez"]]),
    E("¿Dónde vive el pez?", ["En el agua", "pez"], [["En un árbol", "arbol"], ["En la arena", "isla"]]),
    E("¿Cómo cuidamos el agua?", ["Cerrando el caño", "mojar_manos"], [["Dejando el caño abierto", "agua_vida"]], { n: 2 }),
    E("¿Qué nos da el árbol?", ["Sombra, aire limpio y frutas", "arbol"], [["Zapatos", "zapatos"], ["Celulares", "celular"]], { nv: [2, 3] })
  ];
})();

/* ---- Ampliación: cuerpo ---- */
(function () {
  "use strict";
  const A = window.A, { E } = A;
  const base = A.BANCOS.cuerpo;
  A.BANCOS.cuerpo = (g) => base(g).concat([
    E("¿Cuántas manos tienes?", "2", ["1", "5"], { img: "mano" }),
    E("¿Cuántos dedos tienes en una mano?", "5", ["3", "10"], { img: "mano", pista: "Cuéntalos con la otra mano." }),
    E("¿Dónde está el cerebro?", ["En la cabeza", "cerebro"], [["En el pie", "pie"], ["En la mano", "mano"]], { nv: [2, 3] }),
    E("¿Qué parte del cuerpo late?", ["El corazón", "corazon"], [["El pelo", "peine"], ["La uña", "mano"]], { nv: [2, 3] })
  ]);
})();
