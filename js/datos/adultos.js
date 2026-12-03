/* =====================================================================
   APRENDO · datos/adultos.js
   Contenido propio para ADULTOS: recibos y boletas, datos personales,
   celular, citas médicas, salud, derechos y formación para el trabajo.
   Lenguaje adulto, sin infantilizar.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen, el } = A;

  /* ---- Recibos y boletas ---- */
  const TIENDAS = ["Bodega Doña Rosa", "Minimarket San Juan", "Bodega El Sol", "Farmacia Salud", "Ferretería Lima"];
  A.boleta = (b) => el("div", { class: "boleta", role: "img", "aria-label": "Boleta de " + b.tienda + ". Total " + A.solesVoz(b.total) },
    el("strong", { class: "bol-tienda" }, b.tienda), el("small", {}, "BOLETA DE VENTA · " + b.fecha),
    el("table", {}, el("tbody", {}, b.items.map((i) => el("tr", {}, el("td", {}, i.c + " " + i.t), el("td", { class: "der" }, A.soles(i.p * i.c)))))),
    el("div", { class: "bol-total" }, el("span", {}, "TOTAL"), el("span", {}, A.soles(b.total))));
  const nuevaBoleta = (n) => {
    const items = A.sample(A.PRODUCTOS, n).map((p) => ({ t: p.t, p: p.precio, c: A.pick([1, 1, 2]) }));
    const total = items.reduce((s, i) => s + i.p * i.c, 0);
    return { tienda: A.pick(TIENDAS.slice(0, 3)), fecha: A.rnd(1, 28) + "/" + String(A.rnd(1, 12)).padStart(2, "0") + "/2027", items, total };
  };
  A.BANCOS.recibos = () => [
    ...gen(15, () => { const b = nuevaBoleta(2); return E("¿Cuánto pagaste en total?", A.soles(b.total), [A.soles(b.total + 200), A.soles(Math.max(100, b.total - 150))], { vis: () => A.boleta(b), pista: "Busca la palabra TOTAL abajo.", clave: "t" + b.total + b.items.map((i) => i.t).join(), nv: [1, 2] }); }),
    ...gen(12, () => { const b = nuevaBoleta(3); return E("¿En qué tienda compraste?", b.tienda, TIENDAS.filter((t) => t !== b.tienda).slice(0, 2), { vis: () => A.boleta(b), pista: "El nombre está arriba.", clave: "n" + b.tienda + b.total, nv: [1, 2] }); }),
    ...gen(15, () => { const b = nuevaBoleta(3); const i = A.pick(b.items); const otros = A.PRODUCTOS.filter((p) => !b.items.some((x) => x.t === p.t)); return E("¿Cuál de estas cosas compraste?", i.t, A.sample(otros, 2).map((p) => p.t), { vis: () => A.boleta(b), clave: "c" + i.t + b.total, nv: [2, 3] }); }),
    ...gen(12, () => { const b = nuevaBoleta(3); const i = A.pick(b.items); return E("¿Cuánto pagaste por " + i.t.toLowerCase() + "?", A.soles(i.p * i.c), [A.soles(i.p * i.c + 100), A.soles(b.total)].filter((x) => x !== A.soles(i.p * i.c)), { vis: () => A.boleta(b), clave: "p" + i.t + b.total, nv: 3 }); }),
    ...gen(10, () => { const monto = A.rnd(30, 120) * 100 + A.pick([0, 50, 80]); const dia = A.rnd(10, 28), mes = A.rnd(0, 11); const serv = A.pick([["luz", "foco"], ["agua", "agua"], ["teléfono", "celular"]]);
      const recibo = () => el("div", { class: "boleta" }, el("strong", { class: "bol-tienda" }, "RECIBO DE " + serv[0].toUpperCase()), el("small", {}, "Cliente: Juana Pérez"), el("div", { class: "bol-total" }, el("span", {}, "TOTAL A PAGAR"), el("span", {}, A.soles(monto))), el("p", {}, "Fecha de vencimiento: " + dia + " de " + A.MESES[mes]));
      return A.pick([E("¿Cuánto tienes que pagar?", A.soles(monto), [A.soles(monto + 1000), A.soles(Math.round(monto / 2))], { vis: recibo, clave: "r" + monto }),
        E("¿Hasta qué fecha debes pagar?", dia + " de " + A.MESES[mes], [(dia > 15 ? dia - 10 : dia + 10) + " de " + A.MESES[mes], dia + " de " + A.MESES[(mes + 3) % 12]], { vis: recibo, clave: "f" + monto, nv: [2, 3], pista: "Busca «Fecha de vencimiento»." })]); }),
    E("¿Para qué sirve guardar la boleta?", ["Para cambiar un producto o reclamar", "boleta"], [["Para nada", "tacho"], ["Para envolver comida", "pan"]], { nv: [2, 3] }),
    E("Te cobraron más de lo que dice el precio. ¿Qué haces?", ["Le muestro la boleta y pido que lo revise", "boleta"], [["Pago y me voy molesto", "enojado"], ["Grito en la tienda", "hablar"]])
  ];

  /* ---- Llenar datos personales (con personas ficticias) ---- */
  const PERSONAS = [
    { nombres: "Rosa", apellidos: "Quispe Huamán", edad: "34", distrito: "Comas", telefono: "987123456", avatar: "👩🏽" },
    { nombres: "Luis", apellidos: "Paredes Soto", edad: "41", distrito: "San Juan de Lurigancho", telefono: "956781234", avatar: "👨🏻" },
    { nombres: "Carmen", apellidos: "Torres Vega", edad: "28", distrito: "Villa El Salvador", telefono: "945612378", avatar: "👩🏻" },
    { nombres: "Jorge", apellidos: "Mamani Cruz", edad: "52", distrito: "Ate", telefono: "912345678", avatar: "👨🏽" },
    { nombres: "Ana", apellidos: "Mendoza Ríos", edad: "23", distrito: "Callao", telefono: "934567812", avatar: "👩🏾" },
    { nombres: "Pedro", apellidos: "Rojas León", edad: "37", distrito: "Surco", telefono: "998877665", avatar: "👨🏾" }
  ];
  const CAMPOS = [{ k: "nombres", t: "Nombres" }, { k: "apellidos", t: "Apellidos" }, { k: "edad", t: "Edad", num: true }, { k: "distrito", t: "Distrito" }, { k: "telefono", t: "Teléfono", num: true }];
  A.BANCOS.datos_personales = () => [
    ...PERSONAS.flatMap((p, i) => [
      { tipo: "formulario", persona: p, campos: CAMPOS.slice(0, 2), q: "Copia los datos de la tarjeta en el formulario.", nv: 1, clave: "f2" + i },
      { tipo: "formulario", persona: p, campos: CAMPOS.slice(0, 3), q: "Copia los datos de la tarjeta en el formulario.", nv: 2, clave: "f3" + i },
      { tipo: "formulario", persona: p, campos: CAMPOS, q: "Copia todos los datos de la tarjeta en el formulario.", nv: 3, clave: "f5" + i }
    ]),
    ...[["Nombres", "Rosa", ["Quispe", "34"]], ["Apellidos", "Quispe Huamán", ["Rosa", "Comas"]], ["Edad", "34", ["987123456", "Rosa"]], ["Distrito", "Comas", ["34", "Quispe"]], ["Teléfono", "987123456", ["34", "Comas"]], ["Fecha de nacimiento", "12/05/1992", ["Comas", "Rosa"]]]
      .map(([campo, ok, m]) => E("En el formulario dice «" + campo + "». ¿Qué escribe Rosa?", ok, m, { img: "documento", vis: () => el("div", { class: "tarjeta-datos" }, el("div", { class: "td-foto" }, "👩🏽"), el("dl", {}, [["Nombres", "Rosa"], ["Apellidos", "Quispe Huamán"], ["Edad", "34"], ["Distrito", "Comas"], ["Teléfono", "987123456"], ["Fecha de nacimiento", "12/05/1992"]].map(([a, b]) => [el("dt", {}, a), el("dd", {}, b)]))) })),
    E("¿Qué documento muestra tu identidad en Perú?", ["El DNI", "dni"], [["La boleta", "boleta"], ["El recibo de luz", "documento"]]),
    E("Una página de internet te pide tu DNI y tu clave del banco. ¿Qué haces?", ["No los escribo y pregunto a alguien de confianza", "limite"], [["Los escribo rápido", "computadora"]], { n: 2 }),
    E("No entiendes qué poner en un formulario. ¿Qué haces?", ["Pido ayuda a la persona que atiende", "pedir_ayuda"], [["Lo dejo en blanco y me voy", "no"], ["Invento algo", "escribir"]]),
    E("¿Qué es la firma?", ["Mi nombre escrito a mi manera, siempre igual", "escribir"], [["Un dibujo diferente cada vez", "lapiz"], ["Mi número de teléfono", "celular"]], { nv: [2, 3] }),
    E("Te piden firmar un papel que no entiendes. ¿Qué haces?", ["No firmo hasta que me lo expliquen", "limite"], [["Firmo sin leer", "escribir"]], { n: 2 })
  ];

  /* ---- Usar el celular ---- */
  A.BANCOS.celular = () => [
    O("Ordena: hago una llamada.", [["Desbloqueo el celular", "celular"], ["Abro «Teléfono» o mis contactos", "llamar"], ["Busco el nombre de la persona", "familia"], ["Toco el botón verde para llamar", "llamar"]], { nv: [1, 2] }),
    O("Ordena: envío un mensaje.", [["Abro la aplicación de mensajes", "mensaje"], ["Elijo a la persona", "familia"], ["Escribo o grabo mi mensaje", "escribir"], ["Reviso y toco enviar", "mensaje"]], { nv: [1, 2, 3] }),
    O("Ordena: guardo un contacto nuevo.", [["Abro «Contactos»", "celular"], ["Toco el botón «+»", "celular"], ["Escribo el nombre y el número", "escribir"], ["Toco «Guardar»", "guardar"]], { nv: [2, 3] }),
    O("Ordena: cargo mi celular.", [["Conecto el cargador al enchufe", "cargador"], ["Conecto el celular", "celular"], ["Espero que cargue", "esperar"], ["Lo desconecto", "enchufe"]], { nv: 1 }),
    O("Ordena: tomo una foto.", [["Abro la cámara", "foto"], ["Apunto a lo que quiero fotografiar", "mirar"], ["Toco el botón redondo", "foto"], ["Reviso la foto en la galería", "celular"]], { nv: [2, 3] }),
    ...gen(10, () => { const n = A.pick(["987654321", "912345678", "945001122", "956789012", "934567890"]); return { tipo: "marcar", numero: n, img: "celular", q: "Marca este número: " + n.replace(/(\d{3})(?=\d)/g, "$1 "), clave: n }; }),
    ...A.situaciones([
      ["celular", "Tu celular tiene poca batería. ¿Qué haces?", "Lo cargo antes de salir", ["Lo apago para siempre", "No hago nada"]],
      ["mensaje", "Te llega un mensaje: «Tu cuenta será bloqueada, envía tu clave». ¿Qué haces?", "No respondo: es un engaño", ["Envío mi clave", "Llamo al número del mensaje"]],
      ["llamar", "Te llaman diciendo que un familiar tuvo un accidente y piden dinero. ¿Qué haces?", "Cuelgo y llamo yo a mi familiar para confirmar", ["Deposito el dinero rápido", "Doy mis datos"]],
      ["contrasena", "¿Por qué pones una clave o patrón al celular?", "Para que nadie más lo use", ["Para que suene", "Para que cargue rápido"]],
      ["celular", "Estás en la calle y necesitas usar el celular. ¿Qué haces?", "Me pongo en un lugar seguro y lo uso rápido", ["Lo uso caminando por la pista", "Lo dejo sobre una mesa y me voy"]],
      ["celular", "No sabes cómo usar una aplicación. ¿Qué haces?", "Pido a alguien de confianza que me enseñe", ["Doy mi clave a un desconocido", "Instalo cualquier cosa"]],
      ["foto", "Alguien te pide que le envíes fotos de tu DNI. ¿Qué haces?", "No las envío si no sé quién es", ["Las envío", "Las publico"]],
      ["celular", "Perdiste tu celular. ¿Qué haces?", "Aviso a mi familia y a la empresa de teléfono", ["No hago nada", "Compro otro sin avisar"], "", [2, 3]],
      ["mensaje", "Te escriben de un número desconocido ofreciendo trabajo fácil con mucho dinero. ¿Qué haces?", "Desconfío y pregunto a alguien", ["Acepto y doy mis datos", "Pago para que me den el trabajo"], "", [2, 3]]
    ])
  ];

  /* ---- Citas médicas y salud ---- */
  const ESPEC = ["Medicina general", "Odontología", "Oftalmología", "Psicología", "Nutrición"];
  const cita = (c) => () => el("div", { class: "boleta cita" }, el("strong", { class: "bol-tienda" }, "🏥 " + c.lugar), el("p", {}, "Paciente: " + c.paciente), el("p", {}, "Especialidad: " + c.esp), el("p", { class: "grande" }, A.cap(c.dia) + " " + c.num + " de " + A.MESES[c.mes]), el("p", { class: "grande" }, "Hora: " + c.hora), el("p", {}, "Traer: DNI" + (c.traer ? " y " + c.traer : "")));
  A.BANCOS.citas = () => [
    ...gen(26, () => {
      const c = { lugar: A.pick(["Centro de Salud San Martín", "Posta Médica Los Olivos", "Hospital Santa Rosa"]), paciente: A.pick(["Rosa Quispe", "Luis Paredes", "Jorge Mamani"]), esp: A.pick(ESPEC), dia: A.pick(A.DIAS.slice(0, 5)), num: A.rnd(1, 28), mes: A.rnd(0, 11), hora: A.pick(["8:00 a. m.", "9:30 a. m.", "11:00 a. m.", "3:00 p. m."]), traer: A.pick(["", "sus análisis", "su carné de citas"]) };
      const p = A.rnd(0, 3);
      if (p === 0) return E("¿Qué día es la cita?", A.cap(c.dia) + " " + c.num + " de " + A.MESES[c.mes], [A.cap(A.DIAS[(A.DIAS.indexOf(c.dia) + 2) % 7]) + " " + ((c.num + 7) % 28 + 1) + " de " + A.MESES[c.mes], A.cap(c.dia) + " " + c.num + " de " + A.MESES[(c.mes + 1) % 12]], { vis: cita(c), clave: "d" + JSON.stringify(c), nv: [1, 2] });
      if (p === 1) return E("¿A qué hora es la cita?", c.hora, ["8:00 a. m.", "9:30 a. m.", "11:00 a. m.", "3:00 p. m."].filter((h) => h !== c.hora).slice(0, 2), { vis: cita(c), clave: "h" + JSON.stringify(c), nv: [1, 2] });
      if (p === 2) return E("¿Qué debe llevar a la cita?", "DNI" + (c.traer ? " y " + c.traer : ""), ["Solo dinero", "Nada"], { vis: cita(c), clave: "t" + JSON.stringify(c), nv: [2, 3] });
      return E("¿Qué especialidad es?", c.esp, A.sample(ESPEC.filter((x) => x !== c.esp), 2), { vis: cita(c), clave: "e" + JSON.stringify(c), nv: [2, 3] });
    }),
    O("Ordena: voy a mi cita médica.", [["Reviso el día y la hora", "calendario"], ["Preparo mi DNI", "dni"], ["Salgo con tiempo", "puntual"], ["Llego y aviso en admisión", "hablar"], ["Espero que me llamen", "esperar"]], { nv: [2, 3] }),
    ...A.situaciones([
      ["doctora", "La doctora te explica algo y no entiendes. ¿Qué haces?", "Le pido que me lo explique con palabras más simples", ["Digo que sí aunque no entienda", "Me voy"]],
      ["medicina", "¿Cómo tomas una medicina?", "Como dice la receta del médico", ["Como yo quiera", "Doble para curarme rápido"]],
      ["medicina", "Te sobró medicina de otra persona. ¿La tomas?", "No, solo tomo lo que me receta mi médico", ["Sí, si me duele algo", "Sí, para probar"]],
      ["calendario", "No puedes ir a tu cita. ¿Qué haces?", "Llamo para avisar y pedir otra fecha", ["No voy y no aviso", "Voy otro día sin avisar"]],
      ["dolor", "Tienes un dolor que no se pasa. ¿Qué haces?", "Voy al centro de salud", ["Espero meses", "Tomo cualquier pastilla"]],
      ["termometro", "Tienes fiebre. ¿Qué te ayuda a saberlo?", "Un termómetro", ["Un reloj", "Una balanza"]],
      ["accidente", "Alguien se desmaya en la calle. ¿A qué número llamas?", "106 (SAMU)", ["116", "115"]],
      ["derechos", "En la consulta, ¿puedes ir acompañado?", "Sí, puedo pedir que me acompañe alguien de confianza", ["No, nunca", "Solo si pago"]],
      ["medicina", "La medicina ya venció. ¿Qué haces?", "No la tomo", ["La tomo igual", "Tomo doble"]],
      ["tranquilo", "Te sientes muy triste muchos días seguidos. ¿Qué haces?", "Lo hablo con alguien de confianza o con un profesional", ["Lo escondo", "Me quedo solo siempre"]]
    ])
  ];

  /* ---- Derechos y cómo pedir apoyo ---- */
  A.BANCOS.derechos = () => [
    ...A.situaciones([
      ["derechos", "¿Las personas con discapacidad tienen los mismos derechos?", "Sí, los mismos derechos que todas las personas", ["No", "Solo algunos"]],
      ["decidir", "¿Quién decide sobre tu vida, tu ropa y tus amistades?", "Yo, con apoyo si lo necesito", ["Cualquier persona", "Nadie"]],
      ["ajuste", "En el trabajo no entiendes las instrucciones escritas. ¿Qué puedes pedir?", "Que me las expliquen con dibujos o en voz alta", ["Nada, debo aguantar", "Renunciar"]],
      ["voto", "¿Las personas con discapacidad pueden votar?", "Sí, es un derecho", ["No", "Solo si alguien vota por ellas"]],
      ["limite", "Alguien te trata mal por tu discapacidad. ¿Qué haces?", "Digo que no está bien y pido ayuda", ["Me quedo callado siempre", "Pienso que es mi culpa"]],
      ["trabajar", "¿Puedes trabajar?", "Sí, tengo derecho a trabajar", ["No", "Solo sin sueldo"]],
      ["dni", "¿Qué documento puede ayudarte a acceder a beneficios por discapacidad en Perú?", "El certificado de discapacidad y el carné del CONADIS", ["La boleta de la bodega", "El recibo de luz"], "", [2, 3]],
      ["pedir_ayuda", "Necesitas ayuda para hacer un trámite. ¿Qué haces?", "Pido apoyo a una persona de confianza o en la ventanilla", ["No hago el trámite", "Le doy mis papeles a un desconocido"]],
      ["derechos", "¿Tienes derecho a estudiar?", "Sí, tengo derecho a la educación", ["No", "Solo de niño"]],
      ["centro_salud", "¿Tienes derecho a atención de salud?", "Sí, a que me atiendan y me expliquen", ["No", "Solo si pago mucho"]],
      ["limite", "Alguien maneja tu dinero sin tu permiso. ¿Qué haces?", "Hablo con alguien de confianza y pido apoyo", ["No digo nada", "Le doy más dinero"]],
      ["hablar", "Quieres decir lo que piensas en una reunión. ¿Qué haces?", "Pido la palabra y hablo con calma", ["Me quedo callado siempre", "Grito"]],
      ["silla_ruedas", "Un lugar no tiene rampa y una persona en silla de ruedas no puede entrar. ¿Qué es eso?", "Una barrera que se debe quitar", ["Algo normal", "Culpa de la persona"], "", [2, 3]],
      ["decidir", "Te ofrecen un trabajo. ¿Quién decide si aceptas?", "Yo, después de pensarlo y preguntar si necesito", ["Mi vecino", "El primero que opine"]],
      ["pedir_ayuda", "¿Pedir ayuda es malo?", "No, todos necesitamos ayuda a veces", ["Sí, es de débiles", "Solo los niños piden ayuda"]],
      ["derechos", "En una oficina no te quieren atender por tu discapacidad. ¿Qué puedes hacer?", "Pedir hablar con el encargado y pedir apoyo para reclamar", ["Irme y no volver", "Gritar"], "", [2, 3]]
    ]),
    O("Ordena: pido un apoyo (ajuste) en el trabajo.", [["Pienso qué me cuesta", "decidir"], ["Pienso qué me ayudaría", "ajuste"], ["Hablo con mi jefa con calma", "jefa"], ["Le explico qué necesito", "hablar"], ["Agradezco y pruebo el cambio", "feliz"]], { nv: [2, 3] })
  ];

  /* ---- Formación para el trabajo ---- */
  const OBJ_T = [["Escoba", "escoba"], ["Balde", "balde"], ["Caja", "caja"], ["Lápiz", "lapiz"], ["Cuaderno", "cuaderno"], ["Llaves", "llaves"], ["Guantes", "guantes_limpieza"], ["Bolsa", "bolsa"], ["Tijeras", "tijeras"], ["Computadora", "computadora"]];
  A.BANCOS.instrucciones = () => [1, 2, 3].flatMap((nv) => gen(12, () => {
    const objs = A.sample(OBJ_T, nv + 2), k = nv + 1;
    const orden = A.sample(A.rango(0, objs.length - 1), k);
    const palabras = ["primero", "después", "luego", "al final"];
    const txt = orden.map((i, j) => (j === 0 ? "Toca primero " : j === k - 1 ? " y al final " : ", " + palabras[j] + " ") + objs[i][0].toLowerCase()).join("") + ".";
    return { tipo: "instrucciones", objetos: objs.map(([t, img]) => ({ t, img })), orden, q: "Sigue la instrucción: " + txt, clave: nv + objs.map((o) => o[1]).join() + orden.join(), nv };
  }));
  A.BANCOS.organizar = () => [
    O("Ordena las tareas del día de trabajo.", [["Marco mi ingreso", "reloj"], ["Me pongo el uniforme", "uniforme_trabajo"], ["Reviso la lista de tareas", "tarea"], ["Hago las tareas una por una", "trabajar"], ["Ordeno mi lugar", "ordenar"], ["Marco mi salida", "reloj"]], { nv: [2, 3] }),
    O("Ordena: limpio una mesa en el trabajo.", [["Me pongo guantes", "guantes_limpieza"], ["Retiro las cosas de la mesa", "caja"], ["Paso el trapo con limpiador", "limpiar"], ["Vuelvo a poner las cosas", "ordenar"]], { nv: [1, 2] }),
    O("Ordena: empaco un pedido.", [["Leo el pedido", "documento"], ["Busco los productos", "caja"], ["Los pongo en la caja", "caja"], ["Cierro la caja", "caja"], ["Pongo la etiqueta con el nombre", "escribir"]], { nv: [2, 3] }),
    O("Ordena: atiendo a un cliente.", [["Saludo: «Buenos días»", "hablar"], ["Escucho qué necesita", "escuchar"], ["Le ayudo o busco a quien sepa", "pedir_ayuda"], ["Me despido amablemente", "feliz"]], { nv: [1, 2, 3] }),
    ...gen(12, () => { const t = A.sample([["Barrer", "barrer", "Limpieza"], ["Trapear", "trapeador", "Limpieza"], ["Sacar la basura", "tacho", "Limpieza"], ["Contar cajas", "caja", "Almacén"], ["Ordenar el estante", "ordenar", "Almacén"], ["Guardar productos", "guardar", "Almacén"], ["Atender la caja", "cajera", "Atención"], ["Saludar a clientes", "hablar", "Atención"]], 6);
      const cajas = [...new Set(t.map((x) => x[2]))]; if (cajas.length < 2) return null;
      return { tipo: "clasificar", q: "¿A qué área pertenece cada tarea?", cajas: cajas.map((c) => ({ id: c, t: c, img: { Limpieza: "limpiar", "Almacén": "caja", "Atención": "hablar" }[c] })), items: t.map(([tt, img, b]) => ({ t: tt, img, b })), clave: t.map((x) => x[0]).sort().join() }; }),
    ...A.situaciones([
      ["tarea", "Tienes muchas tareas. ¿Qué haces primero?", "Lo más urgente o lo que me dijo mi jefa", ["Lo que más me gusta", "Nada"]],
      ["tarea", "Terminaste tu tarea. ¿Qué haces?", "Aviso y pregunto qué sigue", ["Me escondo", "Me voy a mi casa"]],
      ["pedir_ayuda", "No sabes usar una herramienta. ¿Qué haces?", "Pido que me enseñen antes de usarla", ["La uso sin saber", "La rompo"]],
      ["companero", "Un compañero necesita ayuda. ¿Qué haces?", "Le ayudo si puedo o aviso a la jefa", ["Me burlo", "Lo ignoro"]],
      ["escribir", "Te dan varias instrucciones. ¿Qué te ayuda a recordarlas?", "Anotarlas o pedir una lista con dibujos", ["No escuchar", "Adivinar"]],
      ["enojado", "Un cliente te habla mal. ¿Qué haces?", "Mantengo la calma y llamo a mi jefa", ["Le grito", "Lo empujo"]]
    ])
  ];
  A.BANCOS.entrevista = () => [
    O("Ordena: me preparo para una entrevista.", [["Averiguo la dirección y la hora", "calendario"], ["Preparo ropa limpia", "camisa"], ["Practico qué voy a decir", "hablar"], ["Llego 10 minutos antes", "puntual"], ["Saludo y me presento", "entrevista"]], { nv: [2, 3] }),
    ...A.situaciones([
      ["entrevista", "Llegas a la entrevista. ¿Qué dices?", "«Buenos días, soy … y vengo a la entrevista»", ["Nada", "«¿Cuánto me van a pagar?» sin saludar"]],
      ["entrevista", "Te preguntan: «¿Por qué quieres trabajar aquí?». ¿Qué respondes?", "«Me gusta este trabajo y quiero aprender»", ["«No sé»", "«Porque me obligaron»"]],
      ["entrevista", "Te preguntan qué sabes hacer. ¿Qué respondes?", "Digo lo que sé hacer bien, con ejemplos", ["Digo que no sé hacer nada", "Invento cosas"]],
      ["hablar", "No entiendes una pregunta. ¿Qué haces?", "Pido que la repitan", ["Respondo cualquier cosa", "Me quedo callado"]],
      ["celular", "Durante la entrevista, ¿qué haces con el celular?", "Lo pongo en silencio y lo guardo", ["Contesto llamadas", "Juego"]],
      ["mirar", "¿Cómo te sientas en la entrevista?", "Derecho, tranquilo y mirando a la persona", ["Echado en la silla", "De espaldas"]],
      ["ajuste", "¿Puedes decir que necesitas un apoyo para trabajar?", "Sí, puedo explicar qué me ayuda a trabajar mejor", ["No, debo esconderlo", "Solo si me preguntan con gritos"]],
      ["feliz", "Termina la entrevista. ¿Qué dices?", "«Gracias por su tiempo»", ["Me voy sin decir nada", "«¿Ya me contrataron?» gritando"]],
      ["nervioso", "Estás nervioso antes de entrar. ¿Qué te ayuda?", "Respirar despacio", ["Salir corriendo", "Gritar"]],
      ["camisa", "¿Cómo vas vestido a una entrevista?", "Limpio y ordenado", ["En pijama", "Con ropa sucia"]],
      ["documento", "¿Qué llevas a una entrevista?", "Mi DNI y mi hoja de vida (CV)", ["Nada", "Mi almohada"]],
      ["entrevista", "Te preguntan si tienes preguntas. ¿Qué puedes preguntar?", "«¿Cuál sería mi horario?»", ["«¿Puedo no venir?»", "Nada nunca"]]
    ])
  ];
  A.BANCOS.puntualidad = () => [
    ...gen(15, () => { const entra = A.rnd(6, 10), viaje = A.pick([30, 60, 90]), tot = entra * 60 - viaje, sale = [Math.floor(tot / 60), tot % 60];
      return E(`Entras a trabajar a las ${entra}:00. El viaje dura ${{ 30: "30 minutos", 60: "1 hora", 90: "1 hora y media" }[viaje]}. ¿A qué hora debes salir de tu casa como máximo?`, A.horaDigital(...sale), [A.horaDigital(entra, 0), A.horaDigital(entra, 30)], { img: "puntual", pista: "Resta el tiempo del viaje a la hora de entrada.", clave: entra + "-" + viaje, nv: [2, 3] }); }),
    ...gen(16, () => { const h = A.rnd(6, 11), m = A.pick([0, 15, 30, 45]); return { tipo: "reloj", h, m, q: "Entras a trabajar a " + A.horaTexto(h, m) + ". Pon esa hora en el reloj.", clave: "r" + h + m, nv: m === 0 ? [1, 2, 3] : m === 30 ? [2, 3] : 3 }; }),
    ...A.situaciones([
      ["llamar", "Vas a llegar tarde al trabajo. ¿Qué haces?", "Aviso a mi jefa antes de la hora de entrada", ["No aviso", "Invento una excusa después"]],
      ["enfermo", "Estás enfermo y no puedes ir a trabajar. ¿Qué haces?", "Aviso temprano y explico", ["No voy y no digo nada", "Voy enfermo sin avisar"]],
      ["puntual", "¿Qué significa ser puntual?", "Llegar a la hora o un poco antes", ["Llegar cuando quiero", "Llegar una hora tarde"]],
      ["despertar", "¿Qué te ayuda a llegar a tiempo?", "Poner una alarma y preparar mis cosas la noche anterior", ["Dormir hasta tarde", "Buscar mis cosas en la mañana"]],
      ["bus", "El bus se demora mucho. ¿Qué haces?", "Envío un mensaje avisando que llegaré tarde", ["Me regreso a casa sin avisar", "Me enojo con el chofer"]],
      ["reloj", "Tu hora de almuerzo es de 1 a 2. ¿A qué hora vuelves?", "A las 2", ["A las 4", "Cuando termine de conversar"]]
    ]),
    O("Ordena: me preparo la noche anterior.", [["Reviso mi horario de mañana", "horario"], ["Preparo mi ropa", "uniforme_trabajo"], ["Pongo la alarma", "despertar"], ["Me duermo temprano", "dormir"]], { nv: [1, 2, 3] })
  ];
})();

/* ---- Ampliación: derechos, datos, celular, organizar y entrevista ---- */
(function () {
  "use strict";
  const A = window.A, { E, O } = A;
  const S = A.situaciones;
  const der = A.BANCOS.derechos, dp = A.BANCOS.datos_personales, cel = A.BANCOS.celular, org = A.BANCOS.organizar, ent = A.BANCOS.entrevista;
  A.BANCOS.derechos = (g) => der(g).concat(S([
    ["decidir", "¿Puedes elegir con quién vivir cuando eres adulto?", "Sí, puedo decidir con apoyo si lo necesito", ["No, nunca", "Lo decide cualquiera"]],
    ["derechos", "¿Tienes derecho a tener tu propio dinero?", "Sí, y a decidir cómo usarlo", ["No", "Solo si otro lo guarda siempre"]],
    ["hablar", "No te dejan opinar en una decisión sobre tu vida. ¿Qué puedes hacer?", "Decir con calma que quiero participar", ["Callarme siempre", "Romper cosas"]],
    ["ajuste", "¿Qué es un ajuste razonable?", "Un cambio que me ayuda a participar en igualdad", ["Un castigo", "Un regalo caro"], "", [2, 3]],
    ["limite", "Alguien te pide firmar un papel sobre tu dinero y no entiendes. ¿Qué haces?", "No firmo hasta entender y pido apoyo", ["Firmo rápido", "Le doy mi DNI"]],
    ["derechos", "¿Tienes derecho a la privacidad?", "Sí, nadie debe leer mis mensajes sin permiso", ["No", "Solo los niños"]],
    ["centro_salud", "En el centro de salud no te explican bien. ¿Qué haces?", "Pido que me expliquen con palabras simples", ["Me voy sin entender", "Grito"]],
    ["voto", "El día de las elecciones necesitas apoyo para votar. ¿Qué puedes hacer?", "Pedir orientación al personal de la mesa", ["No votar nunca", "Darle mi DNI a un extraño"], "", [2, 3]],
    ["trabajar", "En el trabajo te pagan menos que a otros por tu discapacidad. ¿Es correcto?", "No, es discriminación", ["Sí, es normal", "No sé y no importa"], "", [2, 3]],
    ["familia", "¿Puedes tener amigos y pareja?", "Sí, es mi derecho", ["No", "Solo si otros eligen"]],
    ["pedir_ayuda", "¿Dónde puedes pedir orientación sobre tus derechos en Perú?", "En el CONADIS, la OMAPED de mi municipalidad o la Defensoría del Pueblo", ["En una bodega", "En ningún lugar"], "", [2, 3]],
    ["derechos", "¿Quién tiene derechos?", "Todas las personas", ["Solo algunas personas", "Nadie"]],
    ["limite", "Te gritan y te insultan seguido en casa. ¿Qué haces?", "Lo cuento a alguien de confianza o llamo a la Línea 100", ["Lo guardo en secreto", "Pienso que lo merezco"]],
    ["decidir", "Te ofrecen un curso. ¿Quién decide si vas?", "Yo, después de informarme", ["El vecino", "Nadie"]]
  ]));
  A.BANCOS.datos_personales = (g) => dp(g).concat([
    E("¿Qué escribes en «Apellidos»?", ["Mis apellidos, por ejemplo: Quispe Huamán", "dni"], [["Mi edad", "fiesta"], ["Mi calle", "casa"]]),
    E("¿Qué escribes en «Edad»?", ["Cuántos años tengo", "fiesta"], [["Mi nombre", "dni"], ["Mi distrito", "casa"]]),
    E("¿Dónde encuentras tu número de DNI?", ["En mi DNI", "dni"], [["En la boleta", "boleta"], ["En el calendario", "calendario"]])
  ]);
  A.BANCOS.celular = (g) => cel(g).concat(S([
    ["celular", "¿Cómo subes el volumen del celular?", "Con los botones del costado", ["Apagándolo", "Moviéndolo fuerte"]],
    ["celular", "El celular se traba. ¿Qué puedes hacer?", "Apagarlo y prenderlo otra vez", ["Tirarlo al suelo", "Mojarlo"]],
    ["mensaje", "Quieres decirle a tu jefa que llegas tarde. ¿Qué haces?", "Le envío un mensaje o la llamo", ["No digo nada", "Publico en redes"]],
    ["llamar", "Te llama un número que no conoces y te pide datos. ¿Qué haces?", "No doy datos y cuelgo", ["Doy mi DNI", "Doy mi clave"]],
    ["foto", "Quieres mandar una foto a tu familia. ¿Qué haces?", "La tomo, abro el chat y la envío", ["La publico para todos", "La borro"]],
    ["internet", "Te piden instalar una aplicación desconocida para ganar dinero. ¿Qué haces?", "No la instalo y pregunto", ["La instalo rápido", "Doy mis datos"]],
    ["celular", "¿Para qué sirve la alarma del celular?", "Para despertarme o recordar algo", ["Para pagar", "Para cargar la batería"]],
    ["contrasena", "Alguien te mira mientras escribes tu clave. ¿Qué haces?", "Tapo la pantalla o espero", ["La digo en voz alta", "Se la presto"]],
    ["mensaje", "Recibes un audio largo y no entiendes. ¿Qué haces?", "Lo escucho otra vez o pido ayuda", ["Lo borro sin escuchar", "Respondo cualquier cosa"]],
    ["calendario", "¿Cómo puedes recordar tu cita médica?", "Pongo un recordatorio en el celular", ["No hago nada", "Borro la cita"]],
    ["llamar", "¿Cómo terminas una llamada?", "Tocando el botón rojo", ["Apagando el celular a la fuerza", "Gritando"]],
    ["celular", "El celular está muy caliente mientras carga. ¿Qué haces?", "Lo desconecto y lo dejo enfriar", ["Lo tapo con la almohada", "Lo meto al agua"]]
  ]));
  A.BANCOS.organizar = (g) => org(g).concat([
    O("Ordena: preparo mi lugar de trabajo.", [["Me lavo las manos", "lavar_manos"], ["Reviso mis herramientas", "caja"], ["Pongo todo a mano", "ordenar"], ["Empiezo la primera tarea", "trabajar"]], { nv: [1, 2] }),
    O("Ordena: reponer un estante en la tienda.", [["Reviso qué falta", "mirar"], ["Traigo los productos del almacén", "caja"], ["Pongo los nuevos atrás y los antiguos adelante", "ordenar"], ["Aviso que terminé", "hablar"]], { nv: [2, 3] }),
    ...S([
      ["tarea", "Tu jefa te da una lista de 3 tareas. ¿Qué haces?", "Las hago una por una y marco las terminadas", ["Hago solo la que me gusta", "Pierdo la lista"]],
      ["reloj", "Te dicen: «termina esto antes del almuerzo». ¿Qué haces?", "Reviso la hora y me organizo", ["Lo dejo para mañana", "No pregunto la hora"]],
      ["companero", "Tu compañero hace mal una tarea. ¿Qué haces?", "Le explico con respeto o aviso a la jefa", ["Me burlo", "Lo empujo"]],
      ["ordenar", "Al terminar el día, ¿qué haces con tus herramientas?", "Las limpio y las guardo en su lugar", ["Las dejo tiradas", "Me las llevo"]],
      ["pedir_ayuda", "Te equivocaste en una tarea. ¿Qué haces?", "Aviso y la corrijo", ["La escondo", "Culpo a otro"]],
      ["escuchar", "Tu jefa habla y tú estás con el celular. ¿Qué haces?", "Guardo el celular y escucho", ["Sigo con el celular", "Me voy"]],
      ["tarea", "No sabes qué hacer después. ¿Qué haces?", "Pregunto a mi jefa", ["Me siento sin hacer nada", "Me voy a casa"]]
    ])
  ]);
  A.BANCOS.entrevista = (g) => ent(g).concat(S([
    ["entrevista", "Te preguntan: «¿Cuáles son tus fortalezas?». ¿Qué respondes?", "«Soy puntual, ordenado y aprendo rápido»", ["«No tengo»", "«No sé, pregúntele a mi mamá»"]],
    ["entrevista", "Te preguntan: «¿Tienes experiencia?». No tienes. ¿Qué respondes?", "«No, pero tengo muchas ganas de aprender»", ["Miento y digo que sí", "Me voy"]],
    ["hablar", "¿Cómo saludas al entrar?", "Con un saludo y una sonrisa", ["Sin mirar a nadie", "Gritando"]],
    ["mirar", "Mientras hablas, ¿a dónde miras?", "A la persona que me entrevista", ["Al piso todo el tiempo", "Al celular"]],
    ["reloj", "La entrevista es a las 10. ¿A qué hora llegas?", "Un poco antes de las 10", ["A las 11", "Cuando pueda"]],
    ["bus", "Te perdiste y vas a llegar tarde a la entrevista. ¿Qué haces?", "Llamo para avisar y pido indicaciones", ["No voy y no aviso", "Llego tarde sin avisar"]],
    ["companero", "¿Puedes ir acompañado a una entrevista?", "Sí, alguien puede acompañarme hasta la puerta o, si lo necesito, apoyarme", ["Nunca", "Solo con 10 personas"]],
    ["entrevista", "Te preguntan si sabes trabajar en equipo. ¿Qué respondes?", "«Sí, me gusta ayudar y escuchar a mis compañeros»", ["«No me gusta la gente»", "No respondo"]],
    ["entrevista", "Te preguntan qué horario puedes trabajar. ¿Qué haces?", "Digo con honestidad mi horario posible", ["Digo cualquier cosa", "Me río"]],
    ["triste", "No te eligieron para el trabajo. ¿Qué haces?", "Agradezco y sigo buscando otro", ["Me rindo para siempre", "Me enojo con todos"]],
    ["mensaje", "Te llaman para decir que te eligieron. ¿Qué preguntas?", "Qué día empiezo, a qué hora y qué debo llevar", ["Nada", "Cuelgo"]],
    ["documento", "¿Qué es un CV u hoja de vida?", "Un papel con mis datos, estudios y experiencia", ["Una receta", "Un boleto de bus"]],
    ["entrevista", "Te preguntan por qué dejaste tu último trabajo. ¿Cómo respondes?", "Con la verdad y con respeto", ["Hablando mal de todos", "No respondo"], "", [2, 3]],
    ["hablar", "Hablas muy rápido por los nervios. ¿Qué haces?", "Respiro y hablo más despacio", ["Hablo más rápido", "Me callo"]],
    ["entrevista", "Al final te dicen «te llamaremos». ¿Qué haces?", "Agradezco y espero la llamada", ["Insisto 20 veces ese día", "Me enojo"]],
    ["camisa", "Tu ropa para la entrevista está arrugada. ¿Qué haces?", "La plancho o elijo otra limpia", ["Voy así", "Uso pijama"]],
    ["llamar", "¿Qué teléfono das en la entrevista?", "Un número donde me puedan llamar", ["Un número inventado", "Ninguno"]],
    ["feliz", "¿Cómo te despides?", "Doy las gracias y me despido amablemente", ["Me voy sin hablar", "Me quedo sin irme"]]
  ]));
})();
