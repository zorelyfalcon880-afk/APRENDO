/* =====================================================================
   APRENDO · catalogo.js
   Menú de la plataforma: secciones, categorías y actividades por edad.
   Para agregar una actividad nueva:
     1) crea su banco en js/datos/ (A.BANCOS.mi_banco = ...)
     2) agrega una línea en ACTIVIDADES con ese banco.
   grupos: n = niños, t = adolescentes, a = adultos.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;

  A.GRUPOS = {
    ninos: { t: "Niños", img: "nino", desc: "Exploro y descubro", saludo: "¡Vamos a explorar! Elige qué quieres aprender." },
    adol: { t: "Adolescentes", img: "joven", desc: "Desarrollo mis habilidades", saludo: "Elige una habilidad para practicar." },
    adultos: { t: "Adultos", img: "adulto", desc: "Aprendo para mi vida diaria", saludo: "Elige una actividad práctica para tu día a día." }
  };
  const L = { ninos: "n", adol: "t", adultos: "a" };

  A.SECCIONES = [
    { id: "aprendo", t: "Aprendo y comprendo", icono: "📚", cats: ["letras", "numeros", "descubro", "micuerpo"] },
    { id: "vida", t: "Mi vida diaria", icono: "🏡", cats: ["dinero", "ropa", "vida", "comunidad", "social", "salud", "tramites", "trabajo"] },
    { id: "jugando", t: "Practico jugando", icono: "🎯", cats: ["juegos"] }
  ];

  A.CATEGORIAS = {
    letras: { t: { ninos: "Letras y cuentos", adol: "Lectura y escritura", adultos: "Lectura para la vida" }, img: "leer", color: "#2f6fb5", g: "nta" },
    numeros: { t: "Números y tiempo", img: "reloj", color: "#7a4cc2", g: "nta" },
    descubro: { t: "Descubro el mundo", img: "flor", color: "#2f8f5b", g: "n" },
    micuerpo: { t: "Mi cuerpo", img: "mano", color: "#d9480f", g: "t" },
    dinero: { t: "Dinero y compras", img: "monedero", color: "#b7791f", g: "nta" },
    ropa: { t: { ninos: "Ropa y vestirme", adol: "Ropa y cuidado personal", adultos: "Ropa y vestirse" }, img: "polera", color: "#c2410c", g: "nta" },
    vida: { t: { ninos: "Me cuido y ayudo en casa", adol: "Vida diaria y cocina", adultos: "Hogar y autonomía" }, img: "cocinar", color: "#0f766e", g: "nta" },
    comunidad: { t: "Comunidad, seguridad y transporte", img: "senal_paradero", color: "#1d4ed8", g: "nta" },
    social: { t: "Amistades, emociones y redes", img: "amigo", color: "#be185d", g: "t" },
    salud: { t: "Salud, emociones y derechos", img: "doctora", color: "#be185d", g: "a" },
    tramites: { t: "Trámites, recibos y celular", img: "documento", color: "#4b5563", g: "a" },
    trabajo: { t: "Formación para el trabajo", img: "trabajar", color: "#166534", g: "a" },
    juegos: { t: "Juegos", img: "puzzle", color: "#9333ea", g: "nta" }
  };

  // [id, categoría, título, imagen, banco, grupos, descripción]
  const ACT = [
    ["letras-abc", "letras", "Abecedario", "leer", "abecedario", "nta", "Escucha cada letra y su palabra."],
    ["letras-inicial", "letras", "¿Con qué letra empieza?", "escribir", "letra_inicial", "nta", "Mira la imagen y elige la letra."],
    ["letras-trazar", "letras", "Trazo letras y números", "lapiz", "trazar", "nta", "Sigue la línea con tu dedo."],
    ["letras-armar", "letras", "Armo palabras", "casa", "armar", "nta", "Arrastra las letras sobre la imagen."],
    ["letras-silabas", "letras", "Uno sílabas", "pato", "silabas", "nta", "Junta las sílabas para formar palabras."],
    ["letras-nombre", "letras", "Mi nombre", "dni", "mi_nombre", "nta", "Escribo y armo mi nombre."],
    ["letras-unir", "letras", "Palabra e imagen", "pan", "palabra_imagen", "nta", "Une cada palabra con su dibujo."],
    ["letras-sopa", "letras", "Sopa de letras", "cuaderno", "sopa", "nta", "Encuentra palabras escondidas."],
    ["letras-escribir", "letras", "Escribo palabras", "escribir", "escribir", "ta", "Escribe con un teclado grande."],
    ["letras-carteles", "letras", "Leo carteles", "salida", "carteles", "nta", "Entiende los carteles de la calle y los edificios."],
    ["letras-cuentos", "letras", { ninos: "Leo cuentos", adol: "Leo historias", adultos: "Leo historias de la vida diaria" }, "leer_cuento", "cuentos", "nta", "Lee por páginas y responde preguntas."],
    ["letras-comprension", "letras", "Compruebo lo que leí", "leer", "comprension", "nta", "Preguntas sobre muchas historias distintas."],

    ["num-contar", "numeros", "Cuento objetos", "contar", "contar", "nta", "¿Cuántos hay?"],
    ["num-mayor", "numeros", "Mayor y menor", "contar", "mayor_menor", "nta", "Compara cantidades y números."],
    ["num-sumas", "numeros", "Sumas con dibujos", "contar", "sumas", "nta", "Junta y cuenta."],
    ["num-restas", "numeros", "Restas con dibujos", "contar", "restas", "nta", "Quita y cuenta lo que queda."],
    ["num-cien", "numeros", "Números hasta 100", "contar", "cien", "nta", "Antes, después y decenas."],
    ["num-reloj", "numeros", "Leo la hora", "reloj", "reloj_leer", "nta", "¿Qué hora marca el reloj?"],
    ["num-reloj-mover", "numeros", "Muevo las agujas", "reloj", "reloj_mover", "nta", "Pon la hora en el reloj."],
    ["num-dias", "numeros", "Días de la semana", "semana", "dias", "nta", "Ordena y reconoce los días."],
    ["num-calendario", "numeros", "Meses y calendario", "calendario", "calendario", "nta", "Busca fechas en el calendario."],
    ["num-rutina", "numeros", "Mi rutina del día", "despertar", "rutina", "nta", "Mañana, tarde y noche."],

    ["des-cuerpo", "descubro", "Mi cuerpo", "mano", "cuerpo", "n", "Toca y conoce tu cuerpo."],
    ["des-sentidos", "descubro", "Los cinco sentidos", "ojo", "sentidos", "n", "Vista, oído, olfato, gusto y tacto."],
    ["des-animales", "descubro", "Animales y sus sonidos", "perro", "animales", "n", "Escucha y reconoce animales."],
    ["des-colores", "descubro", "Colores y formas", "flor", "colores_formas", "n", "Reconoce colores y figuras."],
    ["des-emociones", "descubro", "Emociones", "feliz", "emociones", "n", "¿Cómo me siento?"],
    ["des-naturaleza", "descubro", "Plantas y naturaleza", "brote", "naturaleza", "n", "Seres vivos y cómo crece una planta."],

    ["din-reconocer", "dinero", "Monedas y billetes", "moneda_1", "reconocer", "nta", "Conoce el dinero peruano."],
    ["din-contar", "dinero", "Cuento dinero", "monedero", "contar_dinero", "nta", "¿Cuánto dinero hay?"],
    ["din-pagar", "dinero", "Pago justo", "pagar", "pagar", "nta", "Arrastra el dinero al mostrador."],
    ["din-vuelto", "dinero", "Doy vuelto: soy cajero", "caja_registradora", "vuelto", "nta", "El cliente paga y tú das el vuelto."],
    ["din-recibir", "dinero", "¿Me dieron bien el vuelto?", "moneda_2", "recibir_vuelto", "nta", "Revisa tu vuelto."],
    ["din-bodega", "dinero", "Compro en la bodega", "bodega", "bodega", "nta", "Compra lo de tu lista y paga."],
    ["din-mercado", "dinero", "Compro en el mercado", "mercado", "mercado", "nta", "Frutas, verduras y más."],
    ["din-alcanza", "dinero", "¿Me alcanza?", "billete_10", "alcanza", "nta", "¿Tengo dinero suficiente?"],
    ["din-comparar", "dinero", "Comparo precios", "comprar", "comparar", "nta", "¿Dónde está más barato?"],
    ["din-presupuesto", "dinero", { adol: "Mi dinero de bolsillo", adultos: "Presupuesto de la semana" }, "alcancia", "presupuesto", "ta", "Reparte tu dinero de la semana."],
    ["din-celular", "dinero", "Pago con celular (tipo Yape)", "celular_pago", "celupago", "a", "Practica un pago paso a paso."],
    ["din-cajero", "dinero", "Uso el cajero automático", "cajero_automatico", "cajero", "a", "Retira dinero con seguridad."],

    ["ropa-vestir", "ropa", { ninos: "Visto al muñeco", adol: "Ropa según el clima", adultos: "Ropa según el clima" }, "chompa", "vestir", "nta", "Frío, calor o lluvia."],
    ["ropa-ocasion", "ropa", "¿Qué ropa uso?", "uniforme_trabajo", "ocasion", "nta", "Trabajo, fiesta, deporte o dormir."],
    ["ropa-pares", "ropa", "Busco la pareja", "calcetines", "pares", "nta", "Empareja calcetines y zapatos."],
    ["ropa-pasos", "ropa", "Me visto paso a paso", "vestirse", "pasos_vestir", "nta", "Botones, cierres y cordones."],
    ["ropa-lavar", "ropa", "Lavo y guardo la ropa", "lavar_ropa", "lavar_ropa", "nta", "Separar, lavar, tender y guardar."],
    ["ropa-cuidado", "ropa", "Mi cuidado personal", "desodorante", "cuidado_personal", "a", "Higiene y cuidado de mi cuerpo."],

    ["vida-mesa", "vida", "Pongo la mesa", "mesa_plato", "mesa", "nt", "Arrastra cada cosa a su lugar."],
    ["vida-dientes", "vida", "Cepillo mis dientes", "cepillarse", "dientes", "n", "¡Limpia los bichitos!"],
    ["vida-higiene", "vida", "Higiene", "lavar_manos", "higiene", "nta", "Manos, dientes y baño."],
    ["vida-cocina", "vida", "Cocino recetas simples", "cocinar", "cocina", "nta", "Recetas y seguridad en la cocina."],
    ["vida-merienda", "vida", "Compro y preparo mi merienda", "platano", "merienda", "nta", "Elige, paga y prepara."],
    ["vida-limpieza", "vida", "Limpio mi casa", "escoba", "limpieza", "nta", "Barrer, lavar platos y ordenar."],
    ["vida-aparatos", "vida", "Uso seguro de aparatos", "enchufe", "aparatos", "nta", "Electricidad y cocina segura."],
    ["vida-etiquetas", "vida", "Leo etiquetas y vencimiento", "vencido", "etiquetas", "nta", "¿Se puede usar o ya venció?"],

    ["com-senales", "comunidad", "Señales", "pare", "senales", "nta", "Tránsito y seguridad."],
    ["com-cruzar", "comunidad", "Cruzo la calle", "paso_peatonal", "cruzar", "nta", "Semáforos y cruce seguro."],
    ["com-bus", "comunidad", { ninos: "Viajo en bus", adol: "Viajo solo en bus", adultos: "Viajo en bus" }, "bus", "bus", "nta", "Ruta, paradero y seguridad."],
    ["com-emergencias", "comunidad", "Números de emergencia", "llamar", "emergencias", "nta", "105, 106, 116 y más."],
    ["comunidad-datos", "comunidad", "Mi dirección y mi teléfono", "casa", "mis_datos", "nta", "Saber dónde vivo y a quién avisar."],
    ["com-peligro", "comunidad", "¿Seguro o peligroso?", "peligro_pic", "peligro", "nta", "Situaciones de peligro."],
    ["com-ayuda", "comunidad", "¿Quién me ayuda?", "pedir_ayuda", "quien_ayuda", "nta", "Personas que pueden ayudarme."],

    ["cue-partes", "micuerpo", "Partes del cuerpo", "mano", "partes_cuerpo", "t", "Pon cada nombre en su lugar."],
    ["cue-cuidado", "micuerpo", "Mi cuidado personal", "desodorante", "cuidado_personal", "t", "Higiene y cuidado de mi cuerpo."],
    ["soc-redes", "social", "Redes sociales seguras", "internet", "redes", "t", "Cuido mis datos y mis fotos."],
    ["soc-limites", "social", "Amistades y límites", "limite", "limites", "t", "Respeto y digo que no."],
    ["soc-emociones", "social", "Mis emociones", "feliz", "emociones", "t", "Reconocer y manejar lo que siento."],

    ["sal-partes", "salud", "Partes del cuerpo", "mano", "partes_cuerpo", "a", "Pon cada nombre en su lugar."],
    ["sal-citas", "salud", "Citas médicas", "tarjeta_cita", "citas", "a", "Leer una cita y cuidar mi salud."],
    ["sal-emociones", "salud", "Mis emociones", "tranquilo", "emociones", "a", "Reconocer y manejar lo que siento."],
    ["sal-limites", "salud", "Relaciones y límites", "limite", "limites", "a", "Respeto, consentimiento y decir que no."],
    ["sal-derechos", "salud", "Mis derechos y cómo pedir apoyo", "derechos", "derechos", "a", "Derechos de las personas con discapacidad."],

    ["tra-recibos", "tramites", "Leo recibos y boletas", "boleta", "recibos", "a", "Total, fecha y productos."],
    ["tra-datos", "tramites", "Lleno mis datos", "documento", "datos_personales", "a", "Formularios con datos de práctica."],
    ["tra-celular", "tramites", "Uso el celular", "celular", "celular", "a", "Llamar, mensajes y evitar engaños."],

    ["tra-instrucciones", "trabajo", "Sigo instrucciones", "escuchar", "instrucciones", "a", "Escucha y hazlo en orden."],
    ["tra-organizar", "trabajo", "Organizo mis tareas", "tarea", "organizar", "a", "Pasos y prioridades."],
    ["tra-entrevista", "trabajo", "Entrevista de trabajo", "entrevista", "entrevista", "a", "Practica qué decir."],
    ["tra-puntual", "trabajo", "Puntualidad y avisos", "puntual", "puntualidad", "a", "Llegar a tiempo y avisar si llego tarde."],

    ["j-memoria", "juegos", "Memoria", "cartas", "memoria", "nta", "Encuentra las parejas."],
    ["j-rompe", "juegos", "Rompecabezas", "puzzle", "rompecabezas", "nta", "4, 9 o 16 piezas."],
    ["j-colorear", "juegos", "Colorear", "pinturas", "colorear", "nta", "Pinta con el dedo."],
    ["j-laberinto", "juegos", "Laberinto", "laberinto_ic", "laberinto", "nta", "Llega a la casa."],
    ["j-dif", "juegos", "Encuentra las diferencias", "mirar", "diferencias", "nta", "Mira bien las dos imágenes."],
    ["j-simon", "juegos", "Simón dice", "escuchar", "simon", "nta", "Repite colores y sonidos."],
    ["j-atrapar", "juegos", "Atrapa lo que cae", "manzana", "atrapar", "nta", "Sin vidas y sin apuro."],
    ["j-clasificar", "juegos", "Clasifico", "caja", "clasificar", "nta", "Cada cosa en su caja."]
  ];
  A.ACTIVIDADES = ACT.map(([id, cat, t, img, banco, g, desc]) => ({ id, cat, t, img, banco, g, desc }));
  A.actividad = (id) => A.ACTIVIDADES.find((a) => a.id === id);

  const txt = (t) => (typeof t === "string" ? t : t[A.grupo] || t.ninos || Object.values(t)[0]);
  A.titulo = (act) => txt(act.t);
  A.tituloCat = (id) => txt(A.CATEGORIAS[id].t);
  A.actsDe = (cat, grupo) => A.ACTIVIDADES.filter((a) => a.cat === cat && a.g.includes(L[grupo]));
  A.catsDe = (grupo) => Object.keys(A.CATEGORIAS).filter((c) => A.CATEGORIAS[c].g.includes(L[grupo]) && A.actsDe(c, grupo).length);
})();
