/* =====================================================================
   APRENDO · datos/comunidad.js
   Bancos de COMUNIDAD, SEGURIDAD Y TRANSPORTE.
   NÚMEROS DE EMERGENCIA DE PERÚ: revisados en diciembre de 2026 en
   gob.pe/547 y medios nacionales. Perú está implementando la central
   única 911 (Lima y Callao primero). Revisar antes de cada publicación.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen, el } = A;

  A.EMERGENCIAS = [
    { num: "105", t: "Policía Nacional", img: "policia", cuando: "un robo, una pelea o alguien que te amenaza", casos: [["Te quieren robar", "robo"], ["Una persona te sigue y te asusta", "desconocido"], ["Ves una pelea en la calle", "enojado"]] },
    { num: "106", t: "SAMU (ambulancia)", img: "accidente", cuando: "una persona muy enferma o herida", casos: [["Una persona se desmayó", "enfermo"], ["Alguien se cayó y no puede levantarse", "dolor"], ["Hay un accidente con heridos", "accidente"]] },
    { num: "116", t: "Bomberos", img: "bombero", cuando: "un incendio, olor a gas o alguien atrapado", casos: [["Hay fuego en una casa", "incendio"], ["Huele mucho a gas", "cocina"], ["Una persona está atrapada", "pedir_ayuda"]] },
    { num: "100", t: "Línea 100 (violencia familiar o sexual)", img: "pedir_ayuda", cuando: "alguien te hace daño o te toca sin permiso", adulto: true, casos: [["Alguien de tu casa te golpea", "triste"], ["Alguien te toca sin tu permiso", "limite"]] },
    { num: "115", t: "Defensa Civil", img: "sismo", cuando: "un sismo, un huaico o una inundación", adulto: true, casos: [["Después de un sismo, tu casa tiene rajaduras", "sismo"]] }
  ];

  /* ---- Señales de tránsito y de seguridad ---- */
  const SEN = [["pare", "Los autos deben detenerse por completo."], ["ceda_paso", "Hay que dejar pasar a los otros primero."], ["semaforo_rojo", "Los autos se detienen."], ["semaforo_verde", "Los autos pueden avanzar."],
    ["semaforo_ambar", "Atención: el semáforo va a cambiar a rojo."], ["peaton_rojo", "Peatón: espera, no cruces."], ["peaton_verde", "Peatón: puedes cruzar mirando a los lados."], ["paso_peatonal", "Por aquí cruzan las personas."],
    ["senal_paradero", "Aquí para el bus."], ["salida", "Por aquí se sale."], ["zona_segura", "Aquí te proteges durante un sismo."], ["punto_reunion", "Aquí se reúnen las personas después de una emergencia."],
    ["extintor", "Aquí hay un extintor para apagar fuego."], ["peligro_electrico", "Peligro: hay electricidad."], ["piso_mojado", "Cuidado: el piso está mojado."], ["no_pasar", "No se puede pasar."],
    ["no_fumar", "Prohibido fumar."], ["bano", "Aquí está el baño."], ["hospital", "Hay un hospital cerca."], ["zona_escolar", "Hay un colegio cerca: los autos van despacio."], ["silla_ruedas", "Lugar accesible para sillas de ruedas."]];
  A.BANCOS.senales = () => {
    const out = [];
    SEN.forEach(([img, sig], i) => {
      const otras = A.sample(SEN.filter((x) => x[0] !== img), 3);
      const nv = i < 10 ? [1, 2, 3] : [2, 3];
      out.push(E("¿Qué significa esta señal?", sig, otras.map((o) => o[1]), { img, nv, pista: "Mira el color y el dibujo." }));
      out.push(E("Busca la señal: " + sig, { img, t: "" }, otras.map((o) => ({ img: o[0], t: "" })), { nv }));
    });
    out.push({ tipo: "explorar", q: "Toca cada señal para conocerla.", items: SEN.slice(0, 8).map(([img, sig]) => ({ t: A.IMG[img].alt, img, info: sig })), nv: 1, clave: "ex1" },
      { tipo: "explorar", q: "Toca cada señal de seguridad para conocerla.", items: SEN.slice(9, 17).map(([img, sig]) => ({ t: A.IMG[img].alt, img, info: sig })), nv: [1, 2], clave: "ex2" },
      { tipo: "clasificar", q: "¿Señal de tránsito o señal de un edificio?", cajas: [{ id: "c", t: "En la calle", img: "calle" }, { id: "e", t: "En un edificio", img: "trabajo" }],
        items: [["pare", "c"], ["ceda_paso", "c"], ["semaforo_rojo", "c"], ["zona_escolar", "c"], ["senal_paradero", "c"], ["salida", "e"], ["extintor", "e"], ["zona_segura", "e"], ["bano", "e"], ["piso_mojado", "e"]].map(([img, b]) => ({ t: A.IMG[img].alt, img, b })), nv: [2, 3] });
    return out;
  };

  /* ---- Cruzar la calle ---- */
  A.BANCOS.cruzar = () => [
    O("Ordena: cruzo la calle.", [["Me detengo en la vereda", "esquina"], ["Busco el paso peatonal", "paso_peatonal"], ["Miro a los dos lados", "mirar"], ["Espero la luz verde para peatones", "peaton_verde"], ["Cruzo caminando, sin correr", "cruzar"]], { nv: [2, 3] }),
    O("Ordena: cruzo la calle.", [["Me detengo", "esperar"], ["Miro a los dos lados", "mirar"], ["Cruzo", "cruzar"]], { nv: 1 }),
    ...[
      ["El semáforo de peatones está en rojo. ¿Qué haces?", "peaton_rojo", ["Espero en la vereda", "esperar"], [["Cruzo corriendo", "deporte"]]],
      ["El semáforo de peatones está en verde. ¿Qué haces?", "peaton_verde", ["Miro a los lados y cruzo", "cruzar"], [["Me quedo jugando en la pista", "pelota"]]],
      ["El semáforo de los autos está en verde. ¿Puedes cruzar?", "semaforo_verde", ["No, los autos van a pasar", "esperar"], [["Sí, cruzo rápido", "deporte"]]],
      ["El semáforo de los autos está en rojo y el de peatones en verde. ¿Qué haces?", "peaton_verde", ["Miro a los lados y cruzo por la cebra", "paso_peatonal"], [["Cruzo por el medio de la pista", "calle"]]],
      ["La luz de peatones empieza a parpadear cuando estás en la vereda. ¿Qué haces?", "peaton_verde", ["Espero el siguiente verde", "esperar"], [["Empiezo a cruzar corriendo", "deporte"]], [2, 3]],
      ["No hay semáforo. ¿Qué haces antes de cruzar?", "calle", ["Miro a los dos lados y espero que no vengan autos", "mirar"], [["Cruzo sin mirar", "cruzar"]]],
      ["Un auto está saliendo de una cochera. ¿Qué haces?", "calle", ["Me detengo y lo dejo salir", "esperar"], [["Paso corriendo por detrás", "deporte"]], [2, 3]],
      ["Tu pelota se fue a la pista. ¿Qué haces?", "pelota", ["Pido ayuda a un adulto", "pedir_ayuda"], [["Corro a la pista a buscarla", "deporte"]]],
      ["¿Por dónde es más seguro cruzar?", "paso_peatonal", ["Por el paso peatonal (cebra)", "paso_peatonal"], [["Entre dos autos estacionados", "calle"]]],
      ["Estás mirando el celular y vas a cruzar. ¿Qué haces?", "celular", ["Guardo el celular y miro la calle", "mirar"], [["Cruzo mirando el celular", "celular"]], [2, 3]],
      ["Es de noche y vas a cruzar. ¿Qué te ayuda?", "noche", ["Cruzar por una esquina con luz", "foco"], [["Cruzar por un lugar oscuro", "noche"]], [2, 3]],
      ["Un bus está parado en el paradero. ¿Cruzas por delante del bus?", "bus", ["No, espero que se vaya para ver bien", "esperar"], [["Sí, paso rápido por delante", "deporte"]], [2, 3]],
      ["Una mototaxi viene rápido. ¿Qué haces?", "mototaxi", ["Espero en la vereda", "esperar"], [["Cruzo antes que llegue", "deporte"]]],
      ["Vas con un niño pequeño. ¿Cómo cruzan?", "nino", ["Agarrados de la mano", "mano"], [["El niño cruza solo adelante", "nino"]], [2, 3]],
      ["¿Dónde caminas en la calle?", "calle", ["Por la vereda", "esquina"], [["Por el medio de la pista", "calle"]]],
      ["Hay una señal de PARE en la esquina. ¿Qué deben hacer los autos?", "pare", ["Detenerse", "pare"], [["Ir más rápido", "taxi"]]],
      ["Un policía de tránsito te dice que esperes. ¿Qué haces?", "policia", ["Espero hasta que me diga que cruce", "esperar"], [["Cruzo igual", "cruzar"]]],
      ["¿Qué usas para ver si vienen autos?", "mirar", ["Mis ojos y mis oídos", "ojo"], [["Mis pies", "pie"]]]
    ].map(([q, img, ok, malas, nv]) => E(q, ok, malas, { img, n: 2, nv: nv || [1, 2, 3] })),
    ...gen(12, () => {
      const luz = A.pick(["peaton_rojo", "peaton_verde"]), rojo = luz === "peaton_rojo";
      const lugar = A.pick(["en la esquina del mercado", "frente al colegio", "cerca del paradero", "en la avenida", "frente al centro de salud", "en la esquina de tu casa"]);
      return E("Estás " + lugar + ". Mira el semáforo de peatones. ¿Qué haces?", rojo ? ["Espero", "esperar"] : ["Miro a los lados y cruzo", "cruzar"], [rojo ? ["Cruzo", "cruzar"] : ["Me quedo para siempre", "dormir"]], { img: luz, n: 2, clave: luz + lugar });
    })
  ];

  /* ---- Viajar en bus: ruta y paradero ---- */
  const PARADAS = ["Parque", "Colegio", "Mercado", "Hospital", "Plaza", "Banco", "Comisaría", "Municipalidad"];
  const PIMG = { Parque: "parque", Colegio: "colegio", Mercado: "mercado", Hospital: "hospital", Plaza: "parque", Banco: "banco", "Comisaría": "comisaria", Municipalidad: "trabajo" };
  A.rutaVis = (paradas, sube) => el("ol", { class: "ruta", "aria-label": "Ruta del bus" }, paradas.map((p, i) => el("li", { class: i === sube ? "aqui" : "" }, A.img(PIMG[p], { cls: "mini-img", decorativa: true }), el("span", {}, p), i === sube ? el("small", {}, "🚏 subes aquí") : null)));
  A.BANCOS.bus = (g) => [
    O("Ordena: viajo en bus.", [["Reviso mi ruta", "internet"], ["Espero en el paradero", "paradero"], ["Levanto la mano para que pare el bus", "bus"], ["Subo y pago el pasaje", "pagar"], ["Toco el timbre antes de mi paradero", "bus"], ["Bajo con cuidado", "paradero"]], { nv: [2, 3] }),
    O("Ordena: viajo en bus.", [["Espero en el paradero", "paradero"], ["Subo al bus", "bus"], ["Pago el pasaje", "pagar"], ["Bajo en mi paradero", "paradero"]], { nv: 1 }),
    ...gen(24, () => {
      const n = A.pick([4, 5, 6]), paradas = A.sample(PARADAS, n), sube = 0, baja = A.rnd(2, n - 1);
      const tipoP = A.pick(["baja", "faltan"]);
      if (tipoP === "faltan") {
        const f = baja - sube;
        return E(`Subes en ${paradas[sube]} y bajas en ${paradas[baja]}. ¿Cuántos paraderos viajas?`, String(f), [String(f + 1), String(Math.max(1, f - 1) === f ? f + 2 : Math.max(1, f - 1))], { vis: () => A.rutaVis(paradas, sube), clave: paradas.join() + baja + "f", nv: [2, 3], pista: "Cuenta los paraderos después del tuyo." });
      }
      return E(`Subes en ${paradas[sube]}. Vas al ${paradas[baja].toLowerCase()}. ¿En qué paradero bajas?`, [paradas[baja], PIMG[paradas[baja]]], A.sample(paradas.filter((_, i) => i !== baja && i !== sube), 2).map((p) => [p, PIMG[p]]), { vis: () => A.rutaVis(paradas, sube), clave: paradas.join() + baja, nv: [1, 2, 3] });
    }),
    ...[
      ["¿Dónde esperas el bus?", "paradero", ["En el paradero", "paradero"], [["En medio de la pista", "calle"], ["En la puerta de mi casa", "casa"]]],
      ["¿Cómo le pides al bus que pare?", "bus", ["Levanto la mano en el paradero", "bus"], [["Me pongo delante del bus", "calle"], ["Grito fuerte", "hablar"]]],
      ["¿Cómo avisas que vas a bajar?", "bus", ["Toco el timbre o le digo al cobrador", "hablar"], [["Salto del bus en movimiento", "deporte"], ["No aviso", "no"]]],
      ["Te pasaste de paradero. ¿Qué haces?", "paradero", ["Bajo en el siguiente y pido ayuda o regreso", "pedir_ayuda"], [["Me quedo en el bus hasta el final", "bus"], ["Me bajo con el bus andando", "deporte"]]],
      ["Una persona desconocida te ofrece llevarte en su auto. ¿Qué haces?", "desconocido", ["Digo que no y espero mi bus", "limite"], [["Subo a su auto", "taxi"]]],
      ["¿Dónde llevas tu dinero del pasaje?", "monedero", ["En un monedero o bolsillo seguro", "monedero"], [["En la mano, a la vista", "billete_10"]]],
      ["El bus está muy lleno. ¿Qué haces?", "bus", ["Espero el siguiente si puedo", "esperar"], [["Me cuelgo de la puerta", "peligro_pic"]]],
      ["¿A quién le preguntas por la ruta?", "chofer", ["Al chofer o al cobrador", "chofer"], [["A cualquier desconocido en la calle oscura", "desconocido"]]],
      ["Te sientas en el bus. Sube una persona mayor. ¿Qué haces?", "abuelo", ["Le ofrezco mi asiento", "silla"], [["Hago como que no la veo", "no"]]],
      ["¿Qué haces cuando llegas a tu destino?", "llamar", ["Aviso a mi familia que llegué bien", "llamar"], [["No aviso a nadie", "no"]], [2, 3]],
      ["Te perdiste. ¿Dónde puedes pedir ayuda?", "perdido", ["A un policía o en una tienda", "policia"], [["A una persona que se ve peligrosa", "desconocido"]]],
      ["Bajas del bus. ¿Por dónde caminas?", "esquina", ["Por la vereda hasta la esquina", "esquina"], [["Por detrás del bus a la pista", "bus"]]]
    ].map(([q, img, ok, malas, nv]) => E(q, ok, malas, { img, nv: nv || [1, 2, 3] }))
  ];

  /* ---- Números de emergencia ---- */
  A.BANCOS.emergencias = (g) => {
    const lista = A.EMERGENCIAS.filter((e) => g !== "ninos" || !e.adulto);
    const out = [
      { tipo: "explorar", q: "Toca cada número para conocerlo.", items: lista.map((e) => ({ t: e.num + " · " + e.t, img: e.img, info: "Llama al " + e.num.split("").join(" ") + " cuando hay " + e.cuando + ".", voz: e.t + ". Número " + e.num.split("").join(" ") + ". Llama cuando hay " + e.cuando })), nv: [1, 2], clave: "exp" },
      { tipo: "unir", q: "Une cada número con quién te ayuda.", pares: lista.map((e) => ({ a: { t: e.num }, b: { t: e.t, img: e.img } })), cant: Math.min(4, lista.length), nv: [2, 3], clave: "unir" }
    ];
    lista.forEach((e) => e.casos.forEach(([c, img]) => {
      const otros = lista.filter((x) => x !== e);
      out.push(E(c + ". ¿A qué número llamas?", e.num + " · " + e.t, A.sample(otros, 2).map((o) => o.num + " · " + o.t), { img, pista: "Piensa quién ayuda en este caso: " + e.t + "." }));
      out.push({ tipo: "marcar", numero: e.num, img, q: c + ". Marca el número de " + e.t.split(" (")[0] + ".", pista: e.t + " te puede ayudar.", nv: [2, 3], clave: "m" + c });
    }));
    out.push(
      E("¿Se puede llamar a emergencias para jugar?", ["No, solo en una emergencia de verdad", "no"], [["Sí, es divertido", "jugar"]], { n: 2 }),
      E("Llamas a emergencias. ¿Qué dices primero?", ["Qué pasó y dónde estoy", "hablar"], [["Un chiste", "feliz"], ["Nada y cuelgo", "no"]], { nv: [2, 3] }),
      E("Si no sabes a qué número llamar, ¿qué haces?", ["Aviso a un adulto de confianza o llamo al 105", "pedir_ayuda"], [["No hago nada", "no"]], { n: 2 }),
      E("¿Las llamadas a emergencias cuestan dinero?", ["No, son gratis", "si"], [["Sí, cuestan mucho", "billete_100"]], { n: 2, nv: [2, 3] })
    );
    return out;
  };

  /* ---- Mi dirección, mi teléfono y a quién avisar ---- */
  A.BANCOS.mis_datos = () => {
    const datos = () => {
      const p = A.perfil(), c = (p && p.contacto) || {};
      return { real: !!(c.direccion || c.telefono), direccion: c.direccion || "Jr. Los Girasoles 123", telefono: (c.telefono || "987654321").replace(/\D/g, ""), contacto: c.nombre || "mi mamá", distrito: c.distrito || "San Juan" };
    };
    const aviso = (d) => (d.real ? "" : " (Datos de ejemplo. Tu cuidador puede guardar tus datos reales en el Modo cuidador.)");
    const ej = [
      () => { const d = datos(); return E("¿Cuál es tu dirección?" + aviso(d), [d.direccion, "casa"], [["Av. Las Palmeras 450", "casa"], ["Calle Los Pinos 87", "casa"]], { voz: "¿Cuál es tu dirección?" }); },
      () => { const d = datos(); return { tipo: "marcar", numero: d.telefono, img: "llamar", q: "Marca el teléfono de " + d.contacto + ": " + d.telefono.replace(/(\d{3})(?=\d)/g, "$1 ") + aviso(d), pista: "Marca número por número." }; },
      () => { const d = datos(); return { tipo: "marcar", numero: d.telefono, img: "llamar", q: "Marca el teléfono de " + d.contacto + " de memoria." + aviso(d), pista: "Es " + d.telefono.replace(/(\d{3})(?=\d)/g, "$1 ") + ".", nv: 3 }; },
      () => { const d = datos(); return E("Te perdiste. ¿A quién avisas?" + aviso(d), [A.cap(d.contacto), "familia"], [["A una persona desconocida", "desconocido"], ["A nadie", "no"]]); },
      () => { const d = datos(); return { tipo: "formulario", q: "Escribe tu dirección." + aviso(d), tarjeta: !d.real || A.Progreso.nivel("comunidad-datos") < 3, persona: { direccion: d.direccion, avatar: "🏠" }, campos: [{ k: "direccion", t: "Mi dirección" }] }; },
      () => { const d = datos(); return { tipo: "formulario", q: "Escribe el teléfono de " + d.contacto + "." + aviso(d), tarjeta: A.Progreso.nivel("comunidad-datos") < 3, persona: { telefono: d.telefono, avatar: "📞" }, campos: [{ k: "telefono", t: "Teléfono de " + d.contacto, num: true }] }; },
      () => { const d = datos(); return E("¿En qué distrito vives?" + aviso(d), d.distrito, ["Miraflores", "Callao", "Comas", "Surco"].filter((x) => x !== d.distrito).slice(0, 2), { img: "casa" }); }
    ];
    const out = [];
    for (let i = 0; i < 5; i++) ej.forEach((f) => out.push(f));
    out.push(
      E("Una persona desconocida te pregunta dónde vives. ¿Qué haces?", ["No le digo y me alejo", "limite"], [["Le digo mi dirección", "casa"]], { n: 2 }),
      E("¿Dónde es bueno llevar el teléfono de tu familia?", ["En una tarjeta en mi mochila o billetera", "tarjeta"], [["En ningún lado", "no"]], { n: 2 }),
      E("¿A quién le puedes dar tu dirección si te pierdes?", ["A un policía o personal de seguridad", "policia"], [["A cualquiera que me pregunte por internet", "internet"]], { n: 2 }));
    return out;
  };

  /* ---- ¿Seguro o peligroso? y ¿quién me ayuda? ---- */
  A.BANCOS.peligro = (g) => [
    ...A.bienMal([
      ["Abrir la puerta a un desconocido", "desconocido", false, "Primero pregunta a un adulto de confianza."], ["Jugar con fósforos", "fosforos", false], ["Ir con un adulto de confianza", "familia", true],
      ["Subir al auto de un desconocido", "taxi", false], ["Gritar y pedir ayuda si alguien te quiere llevar", "pedir_ayuda", true], ["Tocar un cable pelado", "peligro_electrico", false],
      ["Usar el cinturón de seguridad", "taxi", true], ["Tomar medicinas sin que un adulto te las dé", "medicina", false, "Las medicinas solo con indicación."], ["Decir que no cuando algo te hace sentir mal", "limite", true],
      ["Contar a un adulto de confianza si algo te asusta", "hablar", true], ["Aceptar dulces de un desconocido", "galletas", false], ["Asomarte por una ventana alta", "casa", false],
      ["Nadar sin un adulto cerca", "isla", false], ["Caminar por la vereda", "esquina", true], ["Guardar un secreto que te hace sentir mal", "triste", false, "Esos secretos se cuentan a un adulto de confianza."],
      ["Salir de la casa sin avisar", "casa", false], ["Ir a la zona segura en un sismo", "zona_segura", true], ["Esconderte si hay fuego", "incendio", false, "Si hay fuego, sal y avisa."]
    ], ["Seguro", "seguro"], ["Peligroso", "peligro_pic"], "¿Es seguro o peligroso?"),
    O("Ordena: hay un sismo.", [["Mantengo la calma", "tranquilo"], ["Voy a la zona segura", "zona_segura"], ["Cuando termina, salgo con cuidado", "salida"], ["Voy al punto de reunión", "punto_reunion"]], { nv: [1, 2, 3] }),
    O("Ordena: hay humo o fuego.", [["Aviso en voz alta: ¡fuego!", "hablar"], ["Salgo agachado, lejos del humo", "salida"], ["Llamo al 116 o pido a un adulto que llame", "bombero"]], { nv: [2, 3] }),
    O("Ordena: me pierdo en un lugar.", [["Me quedo quieto y respiro", "tranquilo"], ["Busco a un policía, vigilante o cajero", "vigilante"], ["Digo mi nombre y el teléfono de mi familia", "llamar"]], { nv: [1, 2, 3] })
  ];
  A.BANCOS.quien_ayuda = () => [
    ...[
      ["Te perdiste en el centro comercial.", ["Un vigilante del lugar", "vigilante"]], ["Te duele mucho la barriga.", ["Un doctor o doctora", "doctora"]], ["Ves fuego en una casa.", ["Los bomberos", "bombero"]],
      ["Alguien te robó tu celular.", ["La policía", "policia"]], ["No sabes qué bus tomar.", ["El chofer o un adulto de confianza", "chofer"]], ["Necesitas una medicina.", ["Una persona de la farmacia", "farmacia"]],
      ["No entiendes una tarea.", [ "Tu profesora o jefa", "profesora"]], ["Te sientes triste y no sabes por qué.", ["Una persona de confianza de tu familia", "familia"]], ["Alguien en internet te pide fotos.", ["Un adulto de confianza", "mama"]],
      ["Una persona se cayó y no se mueve.", ["La ambulancia (SAMU 106)", "accidente"]], ["En el trabajo te lastimaste.", ["Tu jefe o jefa", "jefa"]], ["Te equivocaste de paradero.", ["El cobrador o un policía", "policia"]]
    ].map(([q, ok]) => E(q + " ¿Quién te puede ayudar?", ok, A.sample([["Un desconocido en la calle oscura", "desconocido"], ["Nadie", "no"], ["Un perro", "perro"], ["Una persona que te asusta", "enojado"]], 2), { img: "pedir_ayuda" })),
    { tipo: "unir", q: "Une cada persona con el lugar donde trabaja.", pares: [["Policía", "policia", "Comisaría", "comisaria"], ["Bombero", "bombero", "Estación de bomberos", "bomberos"], ["Doctora", "doctora", "Centro de salud", "centro_salud"], ["Profesora", "profesora", "Colegio", "colegio"], ["Cajera", "cajera", "Banco", "banco"], ["Vendedor", "vendedor", "Bodega", "bodega"]].map(([a, ai, b, bi]) => ({ a: { t: a, img: ai }, b: { t: b, img: bi } })), nv: [2, 3] },
    ...[["policia", "Policía", "Nos cuida y ayuda si hay un robo o peligro."], ["bombero", "Bombero", "Apaga incendios y rescata personas."], ["doctora", "Doctora", "Nos cura cuando estamos enfermos."], ["enfermera", "Enfermera", "Nos cuida en el centro de salud."], ["vigilante", "Vigilante", "Cuida un lugar y ayuda si te pierdes."], ["chofer", "Chofer", "Maneja el bus."]]
      .map(([img, t, d]) => E("¿Quién " + d.charAt(0).toLowerCase() + d.slice(1).replace(/\.$/, "") + "?", [t, img], A.sample([["Policía", "policia"], ["Bombero", "bombero"], ["Doctora", "doctora"], ["Chofer", "chofer"], ["Vigilante", "vigilante"], ["Enfermera", "enfermera"]].filter((x) => x[1] !== img), 2)))
  ];
})();

/* ---- Ampliación: emergencias, mis datos y quién me ayuda ---- */
(function () {
  "use strict";
  const A = window.A, { E, O } = A;
  const em = A.BANCOS.emergencias, md = A.BANCOS.mis_datos, qa = A.BANCOS.quien_ayuda;
  A.BANCOS.emergencias = (g) => em(g).concat([
    O("Ordena: llamo a emergencias.", [["Respiro y me calmo", "tranquilo"], ["Marco el número", "llamar"], ["Digo qué pasó", "hablar"], ["Digo dónde estoy", "casa"], ["Escucho lo que me dicen", "escuchar"]], { nv: [2, 3] }),
    E("¿Qué número es de los bomberos?", "116", ["105", "106"], { img: "bombero" }),
    E("¿Qué número es de la policía?", "105", ["116", "106"], { img: "policia" }),
    E("¿Qué número es de la ambulancia (SAMU)?", "106", ["105", "116"], { img: "accidente" }),
    E("Hay una emergencia y estás con un adulto. ¿Qué haces?", ["Le aviso al adulto enseguida", "pedir_ayuda"], [["Me escondo", "asustado"]], { n: 2 }),
    E("¿Dónde es bueno guardar los números de emergencia?", ["En los contactos del celular y en un papel en casa", "celular"], [["En ningún lado", "no"]], { n: 2 }),
    E("Tu amigo se cortó y sale un poco de sangre. ¿Qué haces primero?", ["Aviso a un adulto y buscamos el botiquín", "botiquin"], [["Llamo a los bomberos", "bombero"], ["No hago nada", "no"]], { nv: [2, 3] })
  ]);
  A.BANCOS.mis_datos = (g) => md(g).concat([
    O("Ordena: me perdí.", [["Me quedo quieto en un lugar seguro", "tranquilo"], ["Busco a un policía o vigilante", "policia"], ["Digo mi nombre", "hablar"], ["Digo el teléfono de mi familia", "llamar"]], { nv: [1, 2, 3] }),
    ...[
      ["¿Qué datos tuyos son privados?", ["Mi dirección y mi teléfono", "casa"], [["Mi color favorito", "flor"], ["Mi comida favorita", "pan"]]],
      ["¿A quién NO le das tu dirección?", ["A un desconocido en internet", "internet"], [["A un policía si me pierdo", "policia"]]],
      ["¿Para qué sirve saber tu dirección?", ["Para volver a casa si me pierdo", "casa"], [["Para nada", "no"], ["Para jugar", "jugar"]]],
      ["¿Para qué sirve saber el teléfono de tu familia?", ["Para avisar si necesito ayuda", "llamar"], [["Para dárselo a cualquiera", "desconocido"]]],
      ["Un desconocido en la calle te pide tu número. ¿Qué haces?", ["No se lo doy", "limite"], [["Se lo doy", "celular"]]],
      ["¿Dónde llevas una tarjeta con tus datos?", ["En la mochila o billetera, guardada", "mochila"], [["Pegada en la espalda", "polera"], ["En la mano mostrándola", "mano"]]],
      ["Te pierdes en un centro comercial. ¿A quién te acercas?", ["Al vigilante o a una cajera", "vigilante"], [["A una persona que te asusta", "desconocido"]]],
      ["¿Cuál de estos es un número de teléfono celular en Perú?", ["987 654 321", "celular"], [["12 de marzo", "calendario"], ["Jr. Las Flores", "casa"]]],
      ["¿Qué es una dirección?", ["Calle y número donde vivo", "casa"], [["Mi edad", "fiesta"], ["Mi nombre", "dni"]]],
      ["Un formulario de la escuela o del trabajo pide tu dirección. ¿Qué haces?", ["La escribo o pido ayuda para escribirla", "escribir"], [["Invento una", "no"]]],
      ["¿Con quién puedes practicar tu dirección y tu teléfono?", ["Con mi familia o mi profesora", "familia"], [["Con un desconocido", "desconocido"]]],
      ["Tu familia cambió de número. ¿Qué haces?", ["Aprendo el número nuevo y actualizo mi tarjeta", "celular"], [["Sigo usando el viejo", "no"]]],
      ["¿Qué dices si llamas a tu familia y estás perdido?", ["Dónde estoy y qué veo cerca", "hablar"], [["Nada y cuelgo", "no"]]],
      ["Un chico del barrio te pregunta en qué piso vives y a qué hora sales. ¿Qué haces?", ["No le digo y lo cuento en casa", "limite"], [["Le digo todo", "hablar"]]],
      ["Si no recuerdas tu dirección, ¿qué te ayuda?", ["Llevarla escrita en una tarjeta", "tarjeta"], [["Adivinar", "decidir"]]],
      ["¿Tu dirección se publica en las redes sociales?", ["No", "no"], [["Sí, para que todos la vean", "internet"]]],
      ["¿Qué es un contacto de emergencia?", ["La persona que llaman si me pasa algo", "familia"], [["Un juego del celular", "jugar"]]],
      ["Llamas a tu familia y no contestan. ¿Qué haces?", ["Llamo a otra persona de confianza o pido ayuda", "pedir_ayuda"], [["Me voy con un desconocido", "desconocido"]]],
      ["Te preguntan tu nombre completo en la comisaría porque te perdiste. ¿Qué haces?", ["Digo mi nombre y mis apellidos", "policia"], [["Me quedo callado", "avergonzado"]]],
      ["¿Qué número marcas para hablar con tu familia?", ["El teléfono de mi familia que aprendí", "llamar"], [["El 116 de los bomberos", "bombero"]]],
      ["¿Dónde está escrita tu dirección en casa?", ["En un recibo de luz o agua", "documento"], [["En un juguete", "pelota"]]]
    ].map(([q, ok, m]) => E(q, ok, m, { n: m.length + 1 > 2 ? undefined : 2 }))
  ]);
  A.BANCOS.quien_ayuda = (g) => qa(g).concat([
    ["Se fue la luz en tu casa y está oscuro.", ["Un adulto de mi familia", "familia"]], ["Te sientes mal en el colegio o el trabajo.", ["La profesora o la jefa", "profesora"]],
    ["Ves a una persona robando.", ["La policía (105)", "policia"]], ["No encuentras la salida en un lugar grande.", ["Un vigilante del lugar", "vigilante"]],
    ["Te duele una muela.", ["El dentista", "doctora"]], ["Hay una fuga de gas.", ["Los bomberos (116)", "bombero"]],
    ["No sabes cuánto cuesta algo en la tienda.", ["El vendedor", "vendedor"]], ["Necesitas ayuda para sacar dinero del cajero.", ["Una persona del banco, adentro del banco", "cajera"]],
    ["Una persona te molesta en el bus.", ["El chofer o el cobrador", "chofer"]], ["Alguien te hace daño en casa.", ["Un adulto de confianza o la Línea 100", "pedir_ayuda"]],
    ["Estás perdido en el parque.", ["Un policía o un vigilante del parque", "policia"]], ["No entiendes una receta médica.", ["La persona de la farmacia o la doctora", "farmacia"]]
  ].map(([s, ok]) => E(s + " ¿Quién te puede ayudar?", ok, A.sample([["Un desconocido que te ofrece dulces", "desconocido"], ["Nadie", "no"], ["Una persona que grita y te asusta", "enojado"], ["Un animal", "perro"]], 2), { img: "pedir_ayuda" })));
})();
