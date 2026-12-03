/* =====================================================================
   APRENDO · datos/adolescentes.js
   Contenido propio para ADOLESCENTES: redes sociales seguras,
   amistades y límites, cuidado personal.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { E, O, gen, el } = A;
  /** Situación: [imagen, situación, buena respuesta, [malas], pista] */
  A.situaciones = (lista) => lista.map(([img, s, ok, malas, pista, nv]) =>
    E(s, ok, malas, { img, pista: pista || "Piensa qué te mantiene seguro y respeta a los demás.", nv: nv || [1, 2, 3], clave: s }));

  /* ---- Redes sociales seguras ---- */
  A.BANCOS.redes = () => [
    ...A.situaciones([
      ["mensaje", "Un desconocido te escribe y te pide una foto. ¿Qué haces?", "No la envío, lo bloqueo y aviso a un adulto", ["Le envío la foto", "Le pido su foto también"]],
      ["contrasena", "Un amigo te pide tu contraseña. ¿Qué haces?", "No la comparto con nadie", ["Se la doy porque es mi amigo", "La publico para no olvidarla"]],
      ["internet", "Un mensaje dice que ganaste un premio si das tus datos. ¿Qué haces?", "No doy mis datos: es un engaño", ["Doy mis datos rápido", "Le paso el mensaje a todos"]],
      ["foto", "Quieres subir una foto. ¿Qué no debe aparecer?", "Mi dirección, mi colegio o mi uniforme", ["Un paisaje bonito", "Mi comida favorita"]],
      ["desconocido", "Alguien que conociste en internet quiere verte en persona. ¿Qué haces?", "Le digo a un adulto de confianza y no voy solo", ["Voy solo sin avisar", "Le doy mi dirección"]],
      ["enojado", "Alguien te insulta en un grupo. ¿Qué haces?", "No respondo con insultos, guardo captura y aviso", ["Le insulto más fuerte", "Me quedo callado y triste para siempre"]],
      ["foto", "Te mandan una foto de otra persona para burlarse. ¿Qué haces?", "No la comparto y digo que no está bien", ["La comparto con todos", "Me burlo también"]],
      ["celular", "Usas el celular hasta muy tarde. ¿Qué te ayuda?", "Dejarlo lejos de la cama a una hora fija", ["Usarlo toda la noche", "Dormir con el celular encendido en la mano"]],
      ["internet", "Un enlace raro dice «mira quién te visitó». ¿Qué haces?", "No lo abro", ["Lo abro", "Lo envío a mis amigos"]],
      ["foto", "Alguien te pide una foto sin ropa. ¿Qué haces?", "Digo que no, lo bloqueo y aviso a un adulto de confianza", ["La envío para que no se enoje", "Le pido que no le diga a nadie"], "Nadie debe pedirte eso. No es tu culpa. Cuéntalo."],
      ["mensaje", "Recibes un mensaje que te hace sentir mal. ¿Qué haces?", "Hablo con un adulto de confianza", ["Lo guardo en secreto", "Respondo con amenazas"]],
      ["contrasena", "¿Qué contraseña es más segura?", "Una larga con letras y números", ["123456", "Mi nombre"]],
      ["celular", "Te prestan un celular para entrar a tu cuenta. ¿Qué haces al terminar?", "Cierro mi sesión", ["Dejo mi cuenta abierta", "Guardo mi contraseña ahí"], "", [2, 3]],
      ["internet", "¿Todo lo que ves en internet es verdad?", "No, hay que revisar y preguntar", ["Sí, todo es verdad", "Solo si tiene muchos me gusta"]],
      ["amigo", "Tu amigo publica algo tuyo que no te gusta. ¿Qué haces?", "Le pido con calma que lo borre", ["Publico algo feo de él", "Lo insulto"]],
      ["desconocido", "Un perfil sin foto te manda solicitud de amistad. ¿Qué haces?", "No la acepto si no lo conozco", ["La acepto", "Le mando mis datos"]],
      ["foto", "¿Puedes subir fotos de otras personas sin preguntar?", "No, primero pido permiso", ["Sí, siempre", "Solo si salen feas"]],
      ["mensaje", "Un desconocido te dice que guardes un secreto entre ustedes. ¿Qué haces?", "Le cuento a un adulto de confianza", ["Guardo el secreto", "Le cuento mis secretos también"]],
      ["celular", "Juegas en línea y alguien te pide dinero o recargas. ¿Qué haces?", "No le doy nada y aviso", ["Le doy el dinero", "Le doy mi tarjeta"]],
      ["internet", "¿Qué datos son privados?", "Mi dirección, mi teléfono y mi contraseña", ["Mi color favorito", "Mi comida favorita"]],
      ["limite", "Alguien te molesta mucho en internet. ¿Qué puedes hacer?", "Bloquear, reportar y contarlo", ["Darle mi dirección", "Seguirle hablando"]],
      ["foto", "Te etiquetan en una foto donde sale tu casa. ¿Qué haces?", "Pido que la quiten o la oculto", ["La dejo así", "La comparto más"], "", [2, 3]],
      ["celular", "Tu celular pide permiso para ver tu ubicación en un juego. ¿Qué haces?", "Le pregunto a un adulto y no lo activo si no hace falta", ["Activo todo sin leer", "Comparto mi ubicación con todos"], "", [2, 3]]
    ]),
    O("Ordena: bloqueo a alguien que me molesta.", [["Abro su perfil", "celular"], ["Toco los tres puntos o el menú", "celular"], ["Elijo «Bloquear»", "limite"], ["Le cuento a un adulto de confianza", "hablar"]], { nv: [2, 3] }),
    ...A.bienMal([["Usar una contraseña difícil", "contrasena", true], ["Compartir mi ubicación con desconocidos", "internet", false], ["Pedir permiso antes de subir fotos de otros", "foto", true], ["Aceptar a todos los desconocidos", "desconocido", false],
      ["Contar si algo me hace sentir mal en internet", "hablar", true], ["Abrir enlaces raros", "internet", false], ["Responder con insultos", "enojado", false], ["Descansar del celular", "dormir", true]], ["Seguro", "seguro"], ["Riesgoso", "peligro_pic"], "¿Es seguro en internet?")
  ];

  /* ---- Amistades, límites y relaciones ---- */
  A.BANCOS.limites = (g) => [
    ...A.situaciones([
      ["abrazo", "Alguien quiere abrazarte y tú no quieres. ¿Qué haces?", "Digo «no, gracias» y me alejo si hace falta", ["Acepto aunque no quiera", "Me quedo callado"]],
      ["amigo", "Un amigo te pide que hagas algo peligroso. ¿Qué haces?", "Digo que no, aunque se enoje", ["Lo hago para quedar bien", "Lo hago en secreto"]],
      ["limite", "Alguien toca tu cuerpo sin permiso. ¿Qué haces?", "Digo ¡NO!, me alejo y se lo cuento a un adulto de confianza", ["Me quedo callado", "Pienso que es mi culpa"], "Tu cuerpo es tuyo. No es tu culpa. Cuéntalo."],
      ["amigo", "Un amigo está triste. ¿Qué haces?", "Le pregunto cómo está y lo escucho", ["Me burlo", "Lo ignoro"]],
      ["hablar", "No estás de acuerdo con tu amiga. ¿Qué haces?", "Le digo lo que pienso con respeto", ["Le grito", "Dejo de hablarle para siempre"]],
      ["enojado", "Alguien se burla de ti. ¿Qué haces?", "Le digo que pare y busco ayuda", ["Le pego", "Me burlo de otro"]],
      ["amigo", "¿Cómo es un buen amigo?", "Me respeta y me cuida", ["Me obliga a hacer cosas", "Se burla de mí"]],
      ["fiesta", "En una fiesta te ofrecen alcohol o cigarros. ¿Qué haces?", "Digo «no, gracias»", ["Lo acepto para no quedar mal", "Lo escondo"]],
      ["amigo", "Quieres jugar con un grupo. ¿Qué haces?", "Pregunto «¿puedo jugar con ustedes?»", ["Les quito la pelota", "Me enojo"]],
      ["avergonzado", "Te equivocaste con un amigo. ¿Qué haces?", "Le pido disculpas", ["Hago como si nada", "Le echo la culpa"]],
      ["hablar", "Alguien te interrumpe cuando hablas. ¿Qué haces?", "Le pido con calma que me deje terminar", ["Le grito", "Me voy llorando"]],
      ["limite", "Una persona te pide guardar un secreto que te hace sentir mal. ¿Qué haces?", "Lo cuento a un adulto de confianza", ["Lo guardo", "Me siento culpable"]],
      ["amigo", "Te gusta alguien. ¿Qué es lo correcto?", "Respetar si me dice que no", ["Insistir aunque diga que no", "Molestarle todo el día"], "", [2, 3]],
      ["desconocido", "Una persona mayor que no conoces te ofrece regalos. ¿Qué haces?", "No acepto y aviso a mi familia", ["Acepto los regalos", "Voy con esa persona"]],
      ["hablar", "No entiendes una explicación. ¿Qué haces?", "Pido que me lo expliquen otra vez", ["Finjo que entendí", "Me enojo"]],
      ["amigo", "Tu amigo no quiere hacer lo mismo que tú. ¿Qué haces?", "Respeto su decisión", ["Lo obligo", "Dejo de ser su amigo"]],
      ["feliz", "Un compañero nuevo está solo en el recreo. ¿Qué haces?", "Lo invito a estar con nosotros", ["Me río de él", "Lo ignoro"]],
      ["limite", "¿Cuándo puedes decir que no?", "Cuando algo no me gusta o me hace sentir mal", ["Nunca", "Solo si un adulto me deja"]]
    ]),
    ...A.bienMal([["Pedir permiso antes de abrazar", "abrazo", true], ["Tocar a alguien sin permiso", "limite", false], ["Decir «no» cuando no quiero", "limite", true], ["Burlarme de alguien", "enojado", false],
      ["Escuchar a mi amigo", "escuchar", true], ["Obligar a alguien a jugar", "enojado", false], ["Pedir disculpas", "avergonzado", true], ["Contar un secreto que me hace sentir mal", "hablar", true]], ["Respetuoso", "si"], ["No respetuoso", "no"], "¿Es una conducta respetuosa?")
  ];

  /* ---- Cuidado personal (adolescentes) ---- */
  A.BANCOS.cuidado_personal = () => [
    O("Ordena: me alisto en la mañana.", [["Me baño", "banarse"], ["Me pongo desodorante", "desodorante"], ["Me visto con ropa limpia", "vestirse"], ["Me peino", "peine"], ["Me cepillo los dientes", "cepillarse"]], { nv: [2, 3] }),
    O("Ordena: me lavo la cara.", [["Me mojo la cara", "mojar_manos"], ["Me lavo con jabón suave", "jabon"], ["Me enjuago", "enjuagar"], ["Me seco con una toalla limpia", "toalla"]], { nv: [1, 2] }),
    O("Ordena: me afeito (con ayuda la primera vez).", [["Me lavo la cara", "mojar_manos"], ["Pongo espuma", "jabon"], ["Paso la máquina despacio", "afeitadora"], ["Me enjuago", "enjuagar"], ["Lavo y guardo la máquina", "guardar"]], { nv: 3 }),
    ...A.situaciones([
      ["desodorante", "Hiciste deporte y sudaste. ¿Qué haces?", "Me baño y me cambio de ropa", ["Me pongo perfume encima", "Me quedo con la ropa sudada"]],
      ["toalla_higienica", "Durante la menstruación, ¿cada cuánto cambias la toalla higiénica?", "Varias veces al día", ["Una vez a la semana", "Nunca"], "Cámbiala cada pocas horas y lávate las manos."],
      ["banarse", "¿Cada cuánto te bañas?", "Todos los días", ["Una vez al mes", "Solo en fiestas"]],
      ["polera", "¿Cada cuánto te cambias de ropa interior?", "Todos los días", ["Una vez a la semana", "Cuando me acuerdo"]],
      ["espejo", "Te salieron granos en la cara. ¿Qué haces?", "Me lavo la cara y no los aprieto", ["Los aprieto fuerte", "Me pongo cualquier crema"]],
      ["dormir", "¿Cuántas horas es bueno dormir?", "Entre 8 y 10 horas", ["2 horas", "Toda la tarde y nada de noche"]],
      ["agua", "Tienes sed. ¿Qué tomas?", "Agua", ["Gaseosa todo el día", "Bebidas energéticas"]],
      ["cepillo", "¿Con quién compartes tu cepillo de dientes?", "Con nadie", ["Con mis amigos", "Con mi hermano"]],
      ["medicina", "Te duele la cabeza. ¿Qué haces?", "Le aviso a un adulto de confianza", ["Tomo cualquier pastilla", "Tomo muchas pastillas"]],
      ["peine", "Vas a salir. ¿Cómo te ves presentable?", "Limpio, peinado y con ropa limpia", ["Sin bañarme", "Con ropa sucia"]],
      ["deporte", "¿Qué ayuda a tu cuerpo a estar sano?", "Moverme, comer bien y dormir", ["Estar todo el día sentado", "Comer solo dulces"]],
      ["dolor", "Algo de tu cuerpo cambia y te preocupa. ¿Qué haces?", "Pregunto a un adulto de confianza o al médico", ["Lo escondo", "Busco solo en internet sin preguntar a nadie"]],
      ["calor", "Vas a estar al sol mucho rato. ¿Qué te pones?", "Gorra y protector solar", ["Nada", "Chompa de lana"]],
      ["almorzar", "¿Por qué es importante desayunar?", "Me da energía para el día", ["No es importante", "Para dormir más"]]
    ].map((x) => (x[0] === "espejo" ? ["mojar_manos", ...x.slice(1)] : x))),
    ...A.bienMal([["Bañarme todos los días", "banarse", true], ["Usar desodorante", "desodorante", true], ["Compartir mi toalla con todos", "toalla", false], ["Lavarme las manos después de ir al baño", "lavar_manos", true],
      ["Dormir muy poco", "cansado", false], ["Cambiar mi ropa interior cada día", "polera", true], ["Usar la misma ropa sudada", "deporte", false], ["Tomar agua", "agua", true]], ["Me cuida", "si"], ["No me cuida", "no"], "¿Esto cuida mi cuerpo?")
  ];
})();
