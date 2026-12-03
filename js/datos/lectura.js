/* =====================================================================
   APRENDO · datos/lectura.js
   Bancos de LETRAS y LECTURA. Para agregar palabras, añade una línea a
   VOCAB: ["PALABRA", "SI-LA-BAS", "id_imagen", "grupos"]
   grupos: n = niños, t = adolescentes, a = adultos.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, gen } = A;

  const VOCAB = [
    ["OSO", "O-SO", "oso", "n"], ["PATO", "PA-TO", "pato", "n"], ["GATO", "GA-TO", "gato", "nta"], ["VACA", "VA-CA", "vaca", "n"],
    ["MESA", "ME-SA", "mesa", "nta"], ["CASA", "CA-SA", "casa", "nta"], ["LUNA", "LU-NA", "luna", "n"], ["MANO", "MA-NO", "mano", "nta"],
    ["UVA", "U-VA", "uva", "nta"], ["PAN", "PAN", "pan", "nta"], ["TAZA", "TA-ZA", "taza", "nta"], ["CAMA", "CA-MA", "cama", "nta"],
    ["PELOTA", "PE-LO-TA", "pelota", "n"], ["LLAMA", "LLA-MA", "llama", "nt"], ["MONO", "MO-NO", "mono", "n"], ["RANA", "RA-NA", "rana", "n"],
    ["PERRO", "PE-RRO", "perro", "nta"], ["NUBE", "NU-BE", "nube", "n"], ["FOCO", "FO-CO", "foco", "nta"], ["TOMATE", "TO-MA-TE", "tomate", "nta"],
    ["PAPA", "PA-PA", "papa", "nta"], ["HUEVO", "HUE-VO", "huevo", "nta"], ["QUESO", "QUE-SO", "queso", "nta"], ["SILLA", "SI-LLA", "silla", "nta"],
    ["ZAPATO", "ZA-PA-TO", "zapatos", "nta"], ["ABEJA", "A-BE-JA", "abeja", "n"], ["LEÓN", "LE-ÓN", "leon", "n"], ["SOL", "SOL", "sol_cielo", "n"],
    ["PIE", "PIE", "pie", "n"], ["CUY", "CUY", "cuy", "n"], ["BOTAS", "BO-TAS", "botas", "nta"], ["PIJAMA", "PI-JA-MA", "pijama", "nt"],
    ["LECHE", "LE-CHE", "leche", "nta"], ["AGUA", "A-GUA", "agua", "nta"], ["ARROZ", "A-RROZ", "arroz", "ta"], ["BUS", "BUS", "bus", "nta"],
    ["BAÑO", "BA-ÑO", "bano", "ta"], ["SALIDA", "SA-LI-DA", "salida", "ta"], ["PELIGRO", "PE-LI-GRO", "peligro", "ta"], ["CAJA", "CA-JA", "caja", "ta"],
    ["PARE", "PA-RE", "pare", "ta"], ["LLAVES", "LLA-VES", "llaves", "ta"], ["JABÓN", "JA-BÓN", "jabon", "nta"], ["PAPEL", "PA-PEL", "papel", "ta"],
    ["CELULAR", "CE-LU-LAR", "celular", "ta"], ["MERCADO", "MER-CA-DO", "mercado", "ta"], ["FARMACIA", "FAR-MA-CIA", "farmacia", "ta"], ["POLICÍA", "PO-LI-CÍ-A", "policia", "ta"],
    ["TAXI", "TA-XI", "taxi", "ta"], ["POLLO", "PO-LLO", "pollo", "ta"], ["FIDEOS", "FI-DE-OS", "fideos", "ta"], ["AZÚCAR", "A-ZÚ-CAR", "azucar", "ta"],
    ["PLATO", "PLA-TO", "plato", "ta"], ["VASO", "VA-SO", "vaso", "nta"], ["OLLA", "O-LLA", "olla", "ta"], ["RELOJ", "RE-LOJ", "reloj", "nta"],
    ["BANCO", "BAN-CO", "banco", "ta"], ["PARQUE", "PAR-QUE", "parque", "nta"], ["HOSPITAL", "HOS-PI-TAL", "hospital", "ta"], ["ACEITE", "A-CEI-TE", "aceite", "ta"],
    ["MOCHILA", "MO-CHI-LA", "mochila", "nt"], ["CUADERNO", "CUA-DER-NO", "cuaderno", "nt"], ["TOALLA", "TO-A-LLA", "toalla", "nta"], ["PEINE", "PEI-NE", "peine", "nta"]
  ].map(([p, s, img, g]) => ({ p, s: s.split("-"), img, g }));
  const letraG = { ninos: "n", adol: "t", adultos: "a" };
  A.vocab = (grupo) => VOCAB.filter((v) => v.g.includes(letraG[grupo] || "n"));

  /* ---- Abecedario: letra, palabra de ejemplo e imagen ---- */
  const ABC = [["A", "agua", "agua"], ["B", "bus", "bus"], ["C", "casa", "casa"], ["D", "dado", "🎲"], ["E", "escoba", "escoba"], ["F", "foco", "foco"],
    ["G", "gato", "gato"], ["H", "huevo", "huevo"], ["I", "isla", "isla"], ["J", "jabón", "jabon"], ["K", "kiwi", "kiwi"], ["L", "leche", "leche"],
    ["M", "mesa", "mesa"], ["N", "naranja", "naranja"], ["Ñ", "ñandú", "nandu"], ["O", "olla", "olla"], ["P", "pan", "pan"], ["Q", "queso", "queso"],
    ["R", "reloj", "reloj"], ["S", "silla", "silla"], ["T", "tomate", "tomate"], ["U", "uva", "uva"], ["V", "vaso", "vaso"], ["W", "wantán", "wantan"],
    ["X", "xilófono", "xilofono"], ["Y", "yogur", "yogur"], ["Z", "zapato", "zapatos"]];
  const NOMBRE_LETRA = { A: "a", B: "be", C: "ce", D: "de", E: "e", F: "efe", G: "ge", H: "hache", I: "i", J: "jota", K: "ka", L: "ele", M: "eme", N: "ene", Ñ: "eñe", O: "o", P: "pe", Q: "cu", R: "erre", S: "ese", T: "te", U: "u", V: "uve", W: "doble uve", X: "equis", Y: "ye", Z: "zeta" };
  A.nombreLetra = (l) => NOMBRE_LETRA[l] || l;

  A.BANCOS.abecedario = () => {
    const grupos = [ABC.slice(0, 9), ABC.slice(9, 18), ABC.slice(18)];
    const explorar = grupos.map((g, k) => ({
      tipo: "explorar", q: "Toca cada letra para escuchar su sonido. Letras de la " + g[0][0] + " a la " + g[g.length - 1][0] + ".",
      items: g.map(([l, w, img]) => ({ t: l + " " + l.toLowerCase(), img, info: l + " de " + w + ".", voz: A.nombreLetra(l) + ". " + l + " de " + w })),
      explica: "Conociste estas letras.", clave: "abc" + k
    }));
    const pregs = gen(30, () => {
      const [l, w, img] = A.pick(ABC);
      const otras = A.sample(ABC.filter((x) => x[0] !== l), 3);
      return E("¿Con qué letra empieza " + w + "?", { t: l, vis: () => A.el("span", { class: "letra-grande" }, l) }, otras.map((o) => ({ t: o[0], vis: () => A.el("span", { class: "letra-grande" }, o[0]) })),
        { img, voz: "¿Con qué letra empieza " + w + "?", pista: A.cap(w) + " empieza con " + A.nombreLetra(l) + ".", clave: "abcq" + l, nv: [2, 3] });
    });
    return [...explorar.map((e) => Object.assign(e, { nv: [1, 2] })), ...pregs, ...gen(27, (i) => {
      const [l] = ABC[i % ABC.length];
      const otras = A.sample(ABC.filter((x) => x[0] !== l), 3);
      return E("Toca la letra " + l, { t: l, vis: () => A.el("span", { class: "letra-grande" }, l) }, otras.map((o) => ({ t: o[0], vis: () => A.el("span", { class: "letra-grande" }, o[0]) })),
        { voz: "Toca la letra " + A.nombreLetra(l), clave: "toca" + l, nv: [1, 2, 3] });
    })];
  };

  /* ---- ¿Con qué letra empieza? (con palabras de su edad) ---- */
  A.BANCOS.letra_inicial = (g) => gen(40, () => {
    const v = A.pick(A.vocab(g)), l = v.p[0];
    const otras = A.sample("ABCDEFGHIJLMNOPRSTUV".split("").filter((x) => x !== l), 3);
    const nv = v.p.length <= 4 ? 1 : v.p.length <= 6 ? 2 : 3;
    return E("¿Con qué letra empieza " + (nv === 1 ? v.p.toLowerCase() : "esta palabra") + "?", { t: l, vis: () => A.el("span", { class: "letra-grande" }, l) },
      otras.map((o) => ({ t: o, vis: () => A.el("span", { class: "letra-grande" }, o) })), { img: v.img, voz: "¿Con qué letra empieza " + v.p.toLowerCase() + "?", pista: "Di la palabra despacio: " + v.p.toLowerCase() + ".", clave: v.p, nv });
  });

  /* ---- Trazar letras y números ---- */
  A.BANCOS.trazar = () => [
    ..."AEIOU12345".split("").map((t) => ({ tipo: "trazar", txt: t, q: "Traza " + (/\d/.test(t) ? "el número " : "la letra ") + t + " con tu dedo.", voz: "Traza " + (/\d/.test(t) ? "el número " + t : "la letra " + A.nombreLetra(t)) + " con tu dedo.", nv: 1 })),
    ..."MPLSTNDCB067890".split("").map((t) => ({ tipo: "trazar", txt: t, q: "Traza " + (/\d/.test(t) ? "el número " : "la letra ") + t + " con tu dedo.", voz: "Traza " + (/\d/.test(t) ? "el número " + t : "la letra " + A.nombreLetra(t)) + " con tu dedo.", nv: 2 })),
    ..."FGHJRVZQaemosp".split("").map((t) => ({ tipo: "trazar", txt: t, q: "Traza la letra " + t + " con tu dedo.", voz: "Traza la letra " + A.nombreLetra(t.toUpperCase()) + (t === t.toLowerCase() ? " minúscula" : "") + " con tu dedo.", nv: 3 }))
  ];

  /* ---- Armar palabras con letras ---- */
  A.BANCOS.armar = (g) => A.vocab(g).map((v) => ({
    tipo: "armar", palabra: v.p, img: v.img, q: "Arma la palabra: " + v.p.toLowerCase(), voz: "Arma la palabra " + v.p.toLowerCase(),
    pista: "Empieza con la letra " + v.p[0] + ".", nv: v.p.length <= 4 ? 1 : v.p.length <= 6 ? 2 : 3
  }));

  /* ---- Unir sílabas ---- */
  A.BANCOS.silabas = (g) => A.vocab(g).filter((v) => v.s.length > 1).map((v) => ({
    tipo: "armar", silabas: true, partes: v.s, palabra: v.p, img: v.img,
    q: "Une las sílabas para formar: " + v.p.toLowerCase(), voz: "Une las sílabas. " + v.s.join(", ").toLowerCase() + ". Forma " + v.p.toLowerCase(),
    extras: v.s.length === 2 ? undefined : undefined, nv: v.s.length === 2 ? [1, 2] : [2, 3]
  }));

  /* ---- Mi nombre ---- */
  A.BANCOS.mi_nombre = () => {
    const tarea = (modo) => () => {
      const p = A.perfil();
      const nombre = p && p.nombre ? A.norm(p.nombre.split(" ")[0]).toUpperCase().replace(/[^A-ZÑ]/g, "") : "";
      if (!nombre) return { tipo: "pedirNombre", q: "¿Cómo te llamas? Escribe tu nombre.", pista: "Puedes pedir ayuda a alguien de confianza." };
      if (modo === "armar") return { tipo: "armar", palabra: nombre, q: "Arma tu nombre: " + A.cap(nombre.toLowerCase()), img: (p.avatar || "🙂"), pista: "Tu nombre empieza con " + nombre[0] + "." };
      if (modo === "escribir") return { tipo: "escribir", palabra: nombre, q: "Escribe tu nombre con el teclado.", img: (p.avatar || "🙂") };
      const otros = A.sample(["ROSA", "LUIS", "CARMEN", "JORGE", "ANA", "PEDRO", "LUCÍA", "MARIO", "SARA", "DIEGO"].filter((x) => x !== nombre), 3);
      return E("¿Cuál es tu nombre?", nombre, otros, { img: p.avatar || "🙂", pista: "Tu nombre empieza con " + nombre[0] + "." });
    };
    const lista = [];
    for (let i = 0; i < 12; i++) { lista.push(Object.assign(tarea("elegir"), {})); lista.push(tarea("armar")); lista.push(tarea("escribir")); }
    return { 1: lista.filter((_, i) => i % 3 !== 2), 2: lista, 3: lista.filter((_, i) => i % 3 !== 0) };
  };

  /* ---- Unir palabra con imagen ---- */
  A.BANCOS.palabra_imagen = (g) => gen(30, () => {
    const set = A.sample(A.vocab(g), 5);
    return { tipo: "unir", q: "Une cada palabra con su imagen.", pares: set.map((v) => ({ a: { t: v.p }, b: { img: v.img } })), clave: set.map((v) => v.p).sort().join() };
  });

  /* ---- Sopa de letras ---- */
  A.BANCOS.sopa = (g) => {
    const corta = A.vocab(g).filter((v) => v.p.length <= 5 && !/[ÁÉÍÓÚ]/.test(v.p));
    const media = A.vocab(g).filter((v) => v.p.length <= 6 && !/[ÁÉÍÓÚ]/.test(v.p));
    const mk = (pool, n, nv) => gen(12, () => {
      const set = A.sample(pool, n);
      return { tipo: "sopa", q: "Busca " + n + " palabras en la sopa de letras.", palabras: set.map((v) => ({ t: v.p, img: v.img })), clave: nv + set.map((v) => v.p).sort().join(), nv };
    });
    return [...mk(corta, 3, 1), ...mk(media, 4, 2), ...mk(media, 5, 3)];
  };

  /* ---- Escribir palabras con teclado grande ---- */
  A.BANCOS.escribir = (g) => A.vocab(g).map((v) => ({ tipo: "escribir", palabra: v.p, img: v.img, q: "Escribe: " + v.p.toLowerCase(), nv: v.p.length <= 4 ? 1 : v.p.length <= 6 ? 2 : 3 }));

  /* =================== CUENTOS =================== */
  const C = (titulo, paginas, preguntas) => ({ titulo, paginas: paginas.map(([t, img]) => ({ t, img })), preguntas: preguntas.map(([q, ops, pista]) => ({ q, ops, ok: 0, pista })) });
  A.CUENTOS = {
    ninos: [
      C("El paseo de Ana", [["Ana sale a caminar con su abuelo.", "abuelo"], ["Llegan a la esquina. Ana se detiene.", "esquina"], ["Ana mira a los dos lados.", "mirar"], ["El semáforo para peatones está en verde.", "peaton_verde"], ["Ana y su abuelo cruzan por la cebra.", "paso_peatonal"]], [
        ["¿Con quién sale Ana?", [["Con su abuelo", "abuelo"], ["Con su profesora", "profesora"], ["Con un perro", "perro"]], "Mira la primera página."],
        ["¿Dónde se detiene Ana?", [["En la esquina", "esquina"], ["En el parque", "parque"], ["En la bodega", "bodega"]]],
        ["¿Qué hace Ana antes de cruzar?", [["Mira a los dos lados", "mirar"], ["Corre rápido", "deporte"], ["Juega con la pelota", "pelota"]]],
        ["¿De qué color está el semáforo?", [["Verde", "peaton_verde"], ["Rojo", "peaton_rojo"], ["Ámbar", "semaforo_ambar"]]],
        ["¿Por dónde cruzan?", [["Por la cebra", "paso_peatonal"], ["Por el medio de los autos", "calle"], ["Por el parque", "parque"]]]]),
      C("Una planta nueva", [["Luis tiene una semilla.", "semilla"], ["La pone en una maceta con tierra.", "planta"], ["Luis le echa un poco de agua.", "agua_vida"], ["Pone la maceta cerca del sol.", "sol_cielo"], ["Días después, sale un brote.", "brote"]], [
        ["¿Qué tiene Luis?", [["Una semilla", "semilla"], ["Una piedra", "piedra"], ["Un juguete", "pelota"]]],
        ["¿Qué le echa Luis?", [["Agua", "agua_vida"], ["Leche", "leche"], ["Jabón", "jabon"]]],
        ["¿Dónde pone la maceta?", [["Cerca del sol", "sol_cielo"], ["Debajo de la cama", "cama"], ["En la refrigeradora", "refrigeradora"]]],
        ["¿Qué sale días después?", [["Un brote", "brote"], ["Una fruta", "manzana"], ["Un árbol grande", "arbol"]]],
        ["¿Qué necesita la planta para crecer?", [["Agua y sol", "sol_cielo"], ["Ropa y zapatos", "zapatos"], ["Oscuridad", "noche"]]]]),
      C("Toto se baña", [["Toto es un perro muy juguetón.", "perro"], ["Toto juega en el parque y se ensucia.", "parque"], ["Mamá prepara agua tibia y jabón.", "jabon"], ["Toto se baña y queda limpio.", "banarse"], ["Mamá lo seca con una toalla.", "toalla"]], [
        ["¿Quién es Toto?", [["Un perro", "perro"], ["Un gato", "gato"], ["Un niño", "nino"]]],
        ["¿Dónde juega Toto?", [["En el parque", "parque"], ["En la cocina", "cocina_lugar"], ["En el bus", "bus"]]],
        ["¿Qué usa mamá para bañarlo?", [["Agua y jabón", "jabon"], ["Arroz", "arroz"], ["Un lápiz", "lapiz"]]],
        ["¿Cómo queda Toto después del baño?", [["Limpio", "banarse"], ["Sucio", "barrer"], ["Triste", "triste"]]],
        ["¿Con qué lo seca mamá?", [["Con una toalla", "toalla"], ["Con un plato", "plato"], ["Con un cuaderno", "cuaderno"]]]]),
      C("El cumpleaños de Mía", [["Hoy es el cumpleaños de Mía.", "fiesta"], ["Sus amigos llegan con regalos.", "regalo"], ["Mía abre un regalo. Es una pelota.", "pelota"], ["Mía está muy feliz.", "feliz"], ["Todos juegan juntos en el patio.", "jugar"]], [
        ["¿Qué celebra Mía?", [["Su cumpleaños", "fiesta"], ["Navidad", "arbol"], ["Un partido", "deporte"]]],
        ["¿Qué traen sus amigos?", [["Regalos", "regalo"], ["Escobas", "escoba"], ["Platos sucios", "plato"]]],
        ["¿Qué hay en el regalo?", [["Una pelota", "pelota"], ["Un zapato", "zapatos"], ["Un pan", "pan"]]],
        ["¿Cómo se siente Mía?", [["Feliz", "feliz"], ["Triste", "triste"], ["Enojada", "enojado"]]],
        ["¿Qué hacen al final?", [["Juegan juntos", "jugar"], ["Duermen", "dormir"], ["Lavan la ropa", "lavar_ropa"]]]]),
      C("Leo va a la bodega", [["Leo quiere comprar pan.", "pan"], ["Mamá le da una moneda de 2 soles.", "moneda_2"], ["Leo camina con mamá a la bodega.", "bodega"], ["Leo pide el pan y paga.", "pagar"], ["La señora le da su vuelto. Leo dice gracias.", "moneda_1"]], [
        ["¿Qué quiere comprar Leo?", [["Pan", "pan"], ["Leche", "leche"], ["Un helado", "helado"]]],
        ["¿Qué le da mamá?", [["Una moneda de 2 soles", "moneda_2"], ["Un billete de 100 soles", "billete_100"], ["Una llave", "llaves"]]],
        ["¿A dónde va Leo?", [["A la bodega", "bodega"], ["Al colegio", "colegio"], ["Al hospital", "hospital"]]],
        ["¿Qué recibe Leo al final?", [["Su vuelto", "moneda_1"], ["Un perro", "perro"], ["Una pelota", "pelota"]]],
        ["¿Qué dice Leo?", [["Gracias", "feliz"], ["Nada", "triste"], ["Adiós, me voy corriendo", "deporte"]]]]),
      C("Un día de lluvia", [["Hoy está lloviendo.", "lluvia"], ["Sara se pone sus botas.", "botas"], ["También se pone su casaca.", "casaca"], ["Sara lleva su paraguas.", "paraguas"], ["Sara llega seca al colegio.", "colegio"]], [
        ["¿Cómo está el día?", [["Lluvioso", "lluvia"], ["Con mucho calor", "calor"], ["Es de noche", "noche"]]],
        ["¿Qué se pone Sara en los pies?", [["Botas", "botas"], ["Sandalias", "sandalias"], ["Pantuflas", "pantuflas"]]],
        ["¿Qué lleva Sara para no mojarse?", [["Un paraguas", "paraguas"], ["Una pelota", "pelota"], ["Lentes de sol", "lentes_sol"]]],
        ["¿A dónde llega Sara?", [["Al colegio", "colegio"], ["A la playa", "isla"], ["Al mercado", "mercado"]]],
        ["¿Cómo llega Sara?", [["Seca", "feliz"], ["Mojada", "lluvia"], ["Dormida", "dormir"]]]]),
      C("La llama Lula", [["Lula es una llama.", "llama"], ["Lula vive en la sierra, cerca de las montañas.", "arbol"], ["En la sierra hace frío.", "frio"], ["Lula tiene mucha lana. La lana la abriga.", "chompa"], ["Lula come pasto con su familia.", "familia"]], [
        ["¿Qué animal es Lula?", [["Una llama", "llama"], ["Un perro", "perro"], ["Un pato", "pato"]]],
        ["¿Dónde vive Lula?", [["En la sierra", "arbol"], ["En el mar", "pez"], ["En la ciudad", "calle"]]],
        ["¿Cómo es el clima en la sierra?", [["Frío", "frio"], ["Muy caluroso", "calor"], ["Siempre llueve", "lluvia"]]],
        ["¿Qué abriga a Lula?", [["Su lana", "chompa"], ["Un paraguas", "paraguas"], ["Una gorra", "gorra"]]],
        ["¿Qué come Lula?", [["Pasto", "planta"], ["Pan", "pan"], ["Helado", "helado"]]]])
    ],
    adol: [
      C("Diego toma el bus", [["Diego quiere ir solo a la casa de su tía.", "joven"], ["Revisa la ruta con su papá antes de salir.", "internet"], ["Espera en el paradero correcto.", "paradero"], ["Sube al bus y paga su pasaje.", "bus"], ["Baja en el paradero y avisa que llegó bien.", "llamar"]], [
        ["¿A dónde quiere ir Diego?", [["A la casa de su tía", "casa"], ["Al hospital", "hospital"], ["Al banco", "banco"]]],
        ["¿Qué hace antes de salir?", [["Revisa la ruta", "internet"], ["Se duerme", "dormir"], ["Apaga el celular", "celular"]]],
        ["¿Dónde espera el bus?", [["En el paradero", "paradero"], ["En medio de la pista", "calle"], ["En la bodega", "bodega"]]],
        ["¿Qué hace al subir al bus?", [["Paga su pasaje", "pagar"], ["Se sienta en el piso", "silla"], ["Grita", "enojado"]]],
        ["¿Qué hace cuando llega?", [["Avisa que llegó bien", "llamar"], ["No avisa a nadie", "no"], ["Se queda en el bus", "bus"]]]]),
      C("Sofía y el mensaje extraño", [["Sofía usa redes sociales en su celular.", "celular"], ["Un desconocido le escribe un mensaje.", "mensaje"], ["Le pide una foto y su dirección.", "foto"], ["Sofía no responde y bloquea a esa persona.", "limite"], ["Después se lo cuenta a su mamá.", "mama"]], [
        ["¿Quién le escribe a Sofía?", [["Un desconocido", "desconocido"], ["Su mamá", "mama"], ["Su profesora", "profesora"]]],
        ["¿Qué le pide el desconocido?", [["Una foto y su dirección", "foto"], ["Un consejo de cocina", "cocinar"], ["La hora", "reloj"]]],
        ["¿Qué hace Sofía?", [["No responde y lo bloquea", "limite"], ["Le manda la foto", "foto"], ["Le da su dirección", "casa"]]],
        ["¿A quién se lo cuenta?", [["A su mamá", "mama"], ["A nadie", "no"], ["Al desconocido", "desconocido"]]],
        ["¿Por qué Sofía hizo bien?", [["Porque cuidó sus datos", "contrasena"], ["Porque fue mala", "enojado"], ["Porque perdió el celular", "celular"]]]]),
      C("Kevin ahorra", [["Kevin quiere unas zapatillas nuevas.", "zapatillas"], ["Cuestan 100 soles.", "billete_100"], ["Cada semana guarda 10 soles en su alcancía.", "alcancia"], ["No gasta todo en golosinas.", "galletas"], ["Después de 10 semanas, Kevin compra sus zapatillas.", "feliz"]], [
        ["¿Qué quiere Kevin?", [["Zapatillas", "zapatillas"], ["Un celular", "celular"], ["Un perro", "perro"]]],
        ["¿Cuánto cuestan?", [["100 soles", "billete_100"], ["10 soles", "billete_10"], ["5 soles", "moneda_5"]]],
        ["¿Cuánto guarda cada semana?", [["10 soles", "billete_10"], ["50 soles", "billete_50"], ["Nada", "no"]]],
        ["¿Dónde guarda su dinero?", [["En una alcancía", "alcancia"], ["En la basura", "tacho"], ["En el bus", "bus"]]],
        ["¿Qué aprendió Kevin?", [["Que ahorrar ayuda", "ahorrar"], ["Que gastar todo es mejor", "galletas"], ["Que las zapatillas son feas", "triste"]]]]),
      C("Camila dice que no", [["Camila está en una fiesta con amigos.", "fiesta"], ["Un chico quiere abrazarla.", "abrazo"], ["Camila no quiere. Dice: «No, gracias».", "limite"], ["El chico entiende y se aleja.", "tranquilo"], ["Camila sigue bailando con sus amigas.", "amigo"]], [
        ["¿Dónde está Camila?", [["En una fiesta", "fiesta"], ["En el hospital", "hospital"], ["En el mercado", "mercado"]]],
        ["¿Qué quiere hacer el chico?", [["Abrazarla", "abrazo"], ["Venderle algo", "vendedor"], ["Llevarla al colegio", "colegio"]]],
        ["¿Qué dice Camila?", [["No, gracias", "limite"], ["Sí, aunque no quiero", "triste"], ["No dice nada", "avergonzado"]]],
        ["¿Qué hace el chico?", [["Entiende y se aleja", "tranquilo"], ["Se enoja y grita", "enojado"], ["Se pone a llorar", "triste"]]],
        ["¿Qué aprendemos?", [["Puedo decir que no", "limite"], ["Siempre debo aceptar", "si"], ["No debo ir a fiestas", "no"]]]]),
      C("Lucas prepara una merienda", [["Lucas tiene hambre en la tarde.", "tarde"], ["Primero se lava las manos.", "lavar_manos"], ["Pela un plátano y corta una manzana.", "platano"], ["Pone la fruta en un plato con yogur.", "yogur"], ["Come tranquilo y limpia la mesa.", "limpiar"]], [
        ["¿Cuándo tiene hambre Lucas?", [["En la tarde", "tarde"], ["En la noche", "noche"], ["Al despertar", "despertar"]]],
        ["¿Qué hace primero?", [["Se lava las manos", "lavar_manos"], ["Come sin lavarse", "almorzar"], ["Ve televisión", "televisor"]]],
        ["¿Qué frutas usa?", [["Plátano y manzana", "platano"], ["Pollo y arroz", "pollo"], ["Pan y queso", "pan"]]],
        ["¿Con qué mezcla la fruta?", [["Con yogur", "yogur"], ["Con aceite", "aceite"], ["Con lejía", "lejia"]]],
        ["¿Qué hace al final?", [["Limpia la mesa", "limpiar"], ["Deja todo sucio", "barrer"], ["Se va a dormir", "dormir"]]]]),
      C("El partido de vóley", [["Valeria juega vóley con su equipo.", "deporte"], ["Su equipo pierde el partido.", "triste"], ["Valeria se siente triste.", "triste"], ["Su amiga Ana le dice: «Jugaste muy bien».", "amigo"], ["Valeria se siente mejor y piensa en practicar más.", "feliz"]], [
        ["¿Qué deporte juega Valeria?", [["Vóley", "deporte"], ["Natación", "pez"], ["Ajedrez", "jugar"]]],
        ["¿Qué pasa con su equipo?", [["Pierde el partido", "triste"], ["Gana el partido", "fiesta"], ["No juega", "dormir"]]],
        ["¿Cómo se siente Valeria?", [["Triste", "triste"], ["Muy feliz", "feliz"], ["Con mucho calor", "calor"]]],
        ["¿Qué le dice Ana?", [["Jugaste muy bien", "amigo"], ["Eres mala", "enojado"], ["No vuelvas", "limite"]]],
        ["¿Qué decide Valeria?", [["Practicar más", "deporte"], ["No jugar nunca", "no"], ["Pelear con Ana", "enojado"]]]])
    ],
    adultos: [
      C("Rosa va al centro de salud", [["Rosa tiene dolor de muela.", "dolor"], ["Saca una cita para el martes a las 9 de la mañana.", "tarjeta_cita"], ["El martes sale temprano con su DNI.", "dni"], ["En el centro de salud, espera su turno.", "centro_salud"], ["La doctora la atiende y le explica qué hacer.", "doctora"]], [
        ["¿Qué le duele a Rosa?", [["La muela", "dolor"], ["El pie", "pie"], ["La espalda", "huesos"]]],
        ["¿Qué día es su cita?", [["El martes", "calendario"], ["El sábado", "fiesta"], ["El domingo", "parque"]]],
        ["¿A qué hora es su cita?", [["A las 9 de la mañana", "manana"], ["A las 9 de la noche", "noche"], ["A las 3 de la tarde", "tarde"]]],
        ["¿Qué lleva Rosa?", [["Su DNI", "dni"], ["Una escoba", "escoba"], ["Su pijama", "pijama"]]],
        ["¿Quién la atiende?", [["La doctora", "doctora"], ["El chofer", "chofer"], ["La cajera", "cajera"]]]]),
      C("Carlos empieza a trabajar", [["Hoy es el primer día de trabajo de Carlos.", "trabajo"], ["Carlos llega 10 minutos antes.", "puntual"], ["Su jefa le explica sus tareas.", "jefa"], ["Carlos no entiende una tarea y pregunta.", "pedir_ayuda"], ["Al final del día, ordena su lugar de trabajo.", "ordenar"]], [
        ["¿Qué día es para Carlos?", [["Su primer día de trabajo", "trabajo"], ["Su cumpleaños", "fiesta"], ["Un día de descanso", "dormir"]]],
        ["¿Cuándo llega Carlos?", [["10 minutos antes", "puntual"], ["Una hora tarde", "reloj"], ["No llega", "no"]]],
        ["¿Quién le explica las tareas?", [["Su jefa", "jefa"], ["Un desconocido", "desconocido"], ["Su abuelo", "abuelo"]]],
        ["¿Qué hace cuando no entiende?", [["Pregunta", "pedir_ayuda"], ["Se va a su casa", "casa"], ["Se queda callado", "avergonzado"]]],
        ["¿Qué hace al final del día?", [["Ordena su lugar", "ordenar"], ["Deja todo tirado", "tacho"], ["Se duerme en el trabajo", "dormir"]]]]),
      C("María compra en el mercado", [["María va al mercado con su lista.", "mercado"], ["Compra papas y tomates.", "papa"], ["Todo cuesta 8 soles.", "moneda_5"], ["Paga con un billete de 10 soles.", "billete_10"], ["Recibe 2 soles de vuelto y lo cuenta.", "moneda_2"]], [
        ["¿A dónde va María?", [["Al mercado", "mercado"], ["Al banco", "banco"], ["Al trabajo", "trabajo"]]],
        ["¿Qué compra?", [["Papas y tomates", "papa"], ["Zapatos", "zapatos"], ["Medicinas", "medicina"]]],
        ["¿Cuánto cuesta todo?", [["8 soles", "moneda_5"], ["20 soles", "billete_20"], ["1 sol", "moneda_1"]]],
        ["¿Con qué billete paga?", [["Con uno de 10 soles", "billete_10"], ["Con uno de 200 soles", "billete_200"], ["Con uno de 50 soles", "billete_50"]]],
        ["¿Cuánto recibe de vuelto?", [["2 soles", "moneda_2"], ["5 soles", "moneda_5"], ["Nada", "no"]]]]),
      C("Jorge paga la luz", [["Jorge recibe el recibo de la luz.", "documento"], ["Lee el monto: 45 soles.", "billete_50"], ["Lee la fecha límite: 20 de junio.", "calendario"], ["Va al banco antes de esa fecha.", "banco"], ["Paga y guarda su comprobante.", "guardar"]], [
        ["¿Qué recibo recibe Jorge?", [["El de la luz", "foco"], ["El del agua", "agua"], ["El del teléfono", "celular"]]],
        ["¿Cuánto tiene que pagar?", [["45 soles", "billete_50"], ["450 soles", "billete_200"], ["4 soles", "moneda_2"]]],
        ["¿Hasta qué fecha puede pagar?", [["Hasta el 20 de junio", "calendario"], ["Hasta el 20 de diciembre", "fiesta"], ["No dice", "no"]]],
        ["¿Dónde paga?", [["En el banco", "banco"], ["En el parque", "parque"], ["En la farmacia", "farmacia"]]],
        ["¿Qué hace con el comprobante?", [["Lo guarda", "guardar"], ["Lo bota", "tacho"], ["Lo regala", "regalo"]]]]),
      C("Elena se pierde", [["Elena va a una tienda nueva en el centro.", "calle"], ["Baja del bus en un paradero que no conoce.", "paradero"], ["Elena se siente nerviosa.", "nervioso"], ["Respira tranquila y entra a una farmacia a pedir ayuda.", "farmacia"], ["Llama a su hermano y le dice dónde está.", "llamar"]], [
        ["¿A dónde va Elena?", [["A una tienda en el centro", "calle"], ["A su trabajo", "trabajo"], ["A la playa", "isla"]]],
        ["¿Cómo se siente al perderse?", [["Nerviosa", "nervioso"], ["Feliz", "feliz"], ["Con sueño", "dormir"]]],
        ["¿Qué hace primero?", [["Respira tranquila", "tranquilo"], ["Corre sin mirar", "deporte"], ["Sube a cualquier auto", "taxi"]]],
        ["¿Dónde pide ayuda?", [["En una farmacia", "farmacia"], ["A un desconocido en la calle oscura", "desconocido"], ["A nadie", "no"]]],
        ["¿A quién llama?", [["A su hermano", "llamar"], ["A un número equivocado", "celular"], ["No llama", "no"]]]]),
      C("Pedro y el sismo", [["Pedro está en su trabajo.", "trabajo"], ["De pronto, empieza un sismo.", "sismo"], ["Pedro mantiene la calma y camina a la zona segura.", "zona_segura"], ["Cuando termina, sale con sus compañeros al punto de reunión.", "punto_reunion"], ["Pedro envía un mensaje a su familia: «Estoy bien».", "mensaje"]], [
        ["¿Dónde está Pedro?", [["En su trabajo", "trabajo"], ["En su cama", "cama"], ["En el bus", "bus"]]],
        ["¿Qué pasa?", [["Un sismo", "sismo"], ["Una fiesta", "fiesta"], ["Llueve mucho", "lluvia"]]],
        ["¿A dónde va durante el sismo?", [["A la zona segura", "zona_segura"], ["Al ascensor", "caja"], ["Debajo de una ventana", "casa"]]],
        ["¿A dónde va cuando termina?", [["Al punto de reunión", "punto_reunion"], ["A dormir", "dormir"], ["A comprar", "comprar"]]],
        ["¿Qué hace al final?", [["Avisa a su familia", "mensaje"], ["Apaga el celular", "celular"], ["Se va de viaje", "bus"]]]])
    ]
  };

  /* Leer cuentos completos. Entre cuento y cuento aparecen preguntas sueltas de otras historias,
     así el banco tiene más de 30 ejercicios y nunca se acaba. */
  A.BANCOS.cuentos = (g) => (A.CUENTOS[g] || A.CUENTOS.ninos).map((c, i) => Object.assign({ tipo: "cuento", q: "Lee el cuento: " + c.titulo, clave: "c" + i }, c))
    .concat(A.BANCOS.comprension(g).map((e) => Object.assign(e, { nv: [1, 2, 3] })));
  /** Preguntas sueltas de comprensión: cada una muestra su propia historia */
  A.BANCOS.comprension = (g) => {
    const out = [];
    (A.CUENTOS[g] || A.CUENTOS.ninos).forEach((c) => c.preguntas.forEach((p, k) => {
      const texto = c.paginas.map((x) => x.t).join(" ");
      out.push(Object.assign(E(p.q, p.ops[0], p.ops.slice(1), { pista: p.pista || "Lee otra vez la historia.", nv: k < 2 ? [1, 2] : [2, 3] }), {
        vis: () => A.el("details", { class: "historia" }, A.el("summary", {}, "📖 " + c.titulo + " (toca para leer)"), A.el("p", {}, texto),
          A.btn("🔊 Escuchar la historia", () => A.voz.hablar(texto, { forzar: true }), "btn sec")),
        img: c.paginas[0].img
      }));
    }));
    return out;
  };

  /* ---- Lectura funcional: carteles de la vida diaria ---- */
  A.BANCOS.carteles = () => {
    const S = [["salida", "SALIDA", "Por aquí se sale del lugar."], ["bano", "BAÑO", "Aquí está el baño."], ["peligro", "PELIGRO", "Hay peligro. Ten cuidado."], ["no_pasar", "NO PASAR", "No puedes entrar ahí."],
      ["piso_mojado", "PISO MOJADO", "Camina despacio, el piso está mojado."], ["zona_segura", "ZONA SEGURA", "Aquí te proteges en un sismo."], ["no_fumar", "NO FUMAR", "Aquí no se puede fumar."],
      ["pare", "PARE", "Los autos deben detenerse."], ["hospital", "HOSPITAL", "Aquí atienden a personas enfermas."], ["extintor", "EXTINTOR", "Aquí hay un extintor para el fuego."],
      ["senal_paradero", "PARADERO", "Aquí para el bus."], ["peligro_electrico", "PELIGRO ELÉCTRICO", "No tocar: hay electricidad."]];
    const out = [];
    S.forEach(([img, txt, sig]) => {
      const otros = A.sample(S.filter((x) => x[0] !== img), 3);
      out.push(E("¿Qué dice este cartel?", txt, otros.map((o) => o[1]), { img, nv: [1, 2], pista: "Mira el dibujo y el color del cartel." }));
      out.push(E("Lee el cartel. ¿Qué significa?", sig, otros.map((o) => o[2]), { img, nv: [2, 3] }));
      out.push(E("Busca el cartel que dice " + txt, { img, t: "" }, otros.map((o) => ({ img: o[0], t: "" })), { nv: [1, 2, 3], voz: "Busca el cartel que dice " + txt.toLowerCase() }));
    });
    return out;
  };
})();
