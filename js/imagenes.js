/* =====================================================================
   APRENDO · imagenes.js
   Registro de TODAS las imágenes. Cada imagen tiene:
     - su archivo definitivo dentro de la carpeta imagenes/
     - texto alternativo (alt)
     - un dibujo SVG temporal que se muestra mientras no exista la foto.
   Cuando guardes la foto real con el mismo nombre en la carpeta correcta,
   APRENDO la usará automáticamente. No hay que cambiar el código.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  A.IMG = {};

  const FONDOS = {
    dinero: "#fff4cf", ropa: "#e4f0ff", alimentos: "#e6f6e1", lugares: "#efe7ff",
    senales: "#ffffff", objetos: "#f3f5f7", animales: "#fff0e0", pictogramas: "#fff8e8", personas: "#e9f7f6"
  };

  /* ---------- Dibujos temporales ---------- */
  const svg = (w, h, cuerpo) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${cuerpo}</svg>`;
  const FUENTE = "font-family='Arial,Helvetica,sans-serif' font-weight='700'";

  function dibEmoji(emoji, fondo) {
    return svg(120, 120,
      `<rect width='120' height='120' rx='22' fill='${fondo}'/>` +
      `<text x='60' y='62' font-size='70' text-anchor='middle' dominant-baseline='central'>${emoji}</text>`);
  }

  function dibMoneda(c) {
    const bimetal = c >= 200, plata = c === 100;
    const ext = plata || bimetal ? (bimetal ? "#d9b34a" : "#c9d1d9") : "#dcae3f";
    const borde = plata ? "#7d8a97" : "#9b7416";
    const int = bimetal ? "#cfd6dd" : ext;
    const valor = c >= 100 ? String(c / 100) : String(c);
    const sub = c >= 100 ? (c === 100 ? "SOL" : "SOLES") : "CÉNTIMOS";
    return svg(120, 120,
      `<circle cx='60' cy='60' r='56' fill='${ext}' stroke='${borde}' stroke-width='4'/>` +
      (bimetal ? `<circle cx='60' cy='60' r='38' fill='${int}' stroke='#8a96a3' stroke-width='2'/>` : `<circle cx='60' cy='60' r='46' fill='none' stroke='${borde}' stroke-width='2' stroke-dasharray='3 4'/>`) +
      `<text x='60' y='${c >= 100 ? 64 : 62}' ${FUENTE} font-size='${valor.length > 1 ? 36 : 44}' text-anchor='middle' fill='#2b2b2b'>${c >= 100 ? "S/" + valor : valor}</text>` +
      `<text x='60' y='88' ${FUENTE} font-size='12' text-anchor='middle' fill='#2b2b2b'>${sub}</text>`);
  }

  const COLOR_BILLETE = { 1000: "#3f9a57", 2000: "#c97a2c", 5000: "#b9553d", 10000: "#3b6fae", 20000: "#8a5aa8" };
  const NOMBRE_BILLETE = { 1000: "DIEZ", 2000: "VEINTE", 5000: "CINCUENTA", 10000: "CIEN", 20000: "DOSCIENTOS" };
  function dibBillete(c) {
    const col = COLOR_BILLETE[c];
    return svg(240, 120,
      `<rect x='3' y='3' width='234' height='114' rx='10' fill='${col}' stroke='#1f2d3a' stroke-width='3'/>` +
      `<rect x='14' y='14' width='212' height='92' rx='6' fill='#ffffff' opacity='.82'/>` +
      `<circle cx='190' cy='60' r='30' fill='${col}' opacity='.35'/>` +
      `<text x='24' y='66' ${FUENTE} font-size='40' fill='#1f2d3a'>S/ ${c / 100}</text>` +
      `<text x='24' y='94' ${FUENTE} font-size='15' fill='#1f2d3a'>${NOMBRE_BILLETE[c]} SOLES</text>`);
  }

  /* Señales: forma + color + símbolo o texto */
  function dibSenal(forma, color, simbolo, texto, colorTexto = "#fff") {
    let f = "";
    if (forma === "octogono") f = `<polygon points='35,4 85,4 116,35 116,85 85,116 35,116 4,85 4,35' fill='${color}' stroke='#fff' stroke-width='5'/>`;
    else if (forma === "triangulo") f = `<polygon points='60,6 116,110 4,110' fill='#fff' stroke='${color}' stroke-width='10' stroke-linejoin='round'/>`;
    else if (forma === "triangulo-inv") f = `<polygon points='4,10 116,10 60,114' fill='#fff' stroke='${color}' stroke-width='10' stroke-linejoin='round'/>`;
    else if (forma === "rombo") f = `<polygon points='60,3 117,60 60,117 3,60' fill='${color}' stroke='#222' stroke-width='3'/>`;
    else if (forma === "circulo") f = `<circle cx='60' cy='60' r='54' fill='#fff' stroke='${color}' stroke-width='10'/>`;
    else f = `<rect x='4' y='4' width='112' height='112' rx='12' fill='${color}'/>`;
    const sim = simbolo ? `<text x='60' y='${texto ? 54 : 64}' font-size='${texto ? 46 : 60}' text-anchor='middle' dominant-baseline='central' fill='${colorTexto}'>${simbolo}</text>` : "";
    const tx = texto ? `<text x='60' y='${simbolo ? 98 : 68}' ${FUENTE} font-size='${simbolo ? 13 : 26}' text-anchor='middle' fill='${colorTexto}'>${texto}</text>` : "";
    return svg(120, 120, f + sim + tx);
  }
  function dibSemaforo(luz, peaton) {
    const on = (c, si) => (si ? c : "#3a3a3a");
    if (peaton) {
      return svg(120, 120,
        `<rect x='30' y='4' width='60' height='112' rx='12' fill='#222'/>` +
        `<circle cx='60' cy='34' r='22' fill='${on("#e53935", luz === "rojo")}'/>` +
        `<circle cx='60' cy='86' r='22' fill='${on("#2e9d4f", luz === "verde")}'/>` +
        `<text x='60' y='36' font-size='26' text-anchor='middle' dominant-baseline='central'>${luz === "rojo" ? "🧍" : ""}</text>` +
        `<text x='60' y='88' font-size='26' text-anchor='middle' dominant-baseline='central'>${luz === "verde" ? "🚶" : ""}</text>`);
    }
    return svg(120, 120,
      `<rect x='35' y='2' width='50' height='116' rx='12' fill='#222'/>` +
      `<circle cx='60' cy='22' r='15' fill='${on("#e53935", luz === "rojo")}'/>` +
      `<circle cx='60' cy='60' r='15' fill='${on("#f9b917", luz === "ambar")}'/>` +
      `<circle cx='60' cy='98' r='15' fill='${on("#2e9d4f", luz === "verde")}'/>`);
  }
  function dibPeatonal() {
    let r = `<rect width='120' height='120' rx='14' fill='#5b6670'/>`;
    for (let i = 0; i < 6; i++) r += `<rect x='${8 + i * 18}' y='20' width='11' height='80' fill='#fff'/>`;
    return svg(120, 120, r);
  }

  /* ---------- Registro ---------- */
  /** reg(carpeta, extensión, [[id, alt, dibujo, descripción para conseguir la foto]]) */
  function reg(carpeta, ext, lista) {
    lista.forEach(([id, alt, d, desc]) => {
      A.IMG[id] = { f: `${carpeta}/${id}.${ext}`, alt, d, desc: desc || alt, carpeta };
    });
  }

  reg("dinero", "jpg", [
    ["moneda_010", "Moneda de 10 céntimos", () => dibMoneda(10), "Foto de frente de una moneda peruana de 10 céntimos, fondo blanco"],
    ["moneda_020", "Moneda de 20 céntimos", () => dibMoneda(20), "Foto de frente de una moneda peruana de 20 céntimos, fondo blanco"],
    ["moneda_050", "Moneda de 50 céntimos", () => dibMoneda(50), "Foto de frente de una moneda peruana de 50 céntimos, fondo blanco"],
    ["moneda_1", "Moneda de 1 sol", () => dibMoneda(100), "Foto de frente de una moneda de 1 sol, fondo blanco"],
    ["moneda_2", "Moneda de 2 soles", () => dibMoneda(200), "Foto de frente de una moneda de 2 soles, fondo blanco"],
    ["moneda_5", "Moneda de 5 soles", () => dibMoneda(500), "Foto de frente de una moneda de 5 soles, fondo blanco"],
    ["billete_10", "Billete de 10 soles", () => dibBillete(1000), "Foto del anverso del billete de 10 soles, horizontal, fondo blanco"],
    ["billete_20", "Billete de 20 soles", () => dibBillete(2000), "Foto del anverso del billete de 20 soles, horizontal, fondo blanco"],
    ["billete_50", "Billete de 50 soles", () => dibBillete(5000), "Foto del anverso del billete de 50 soles, horizontal, fondo blanco"],
    ["billete_100", "Billete de 100 soles", () => dibBillete(10000), "Foto del anverso del billete de 100 soles, horizontal, fondo blanco"],
    ["billete_200", "Billete de 200 soles", () => dibBillete(20000), "Foto del anverso del billete de 200 soles, horizontal, fondo blanco"],
    ["monedero", "Monedero", "👛", "Monedero o billetera abierta, fondo blanco"],
    ["caja_registradora", "Caja de una tienda", "🏧", "Caja o mostrador de bodega con caja registradora"],
    ["cajero_automatico", "Cajero automático", "🏧", "Cajero automático de banco, de frente, sin logos visibles"],
    ["tarjeta", "Tarjeta de banco", "💳", "Tarjeta bancaria genérica, sin números reales"],
    ["celular_pago", "Pago con celular", "📲", "Mano sosteniendo un celular con pantalla de pago (sin marcas)"],
    ["alcancia", "Alcancía", "🐷", "Alcancía de cerámica, fondo blanco"]
  ]);
  A.DINERO_IMG = { 10: "moneda_010", 20: "moneda_020", 50: "moneda_050", 100: "moneda_1", 200: "moneda_2", 500: "moneda_5", 1000: "billete_10", 2000: "billete_20", 5000: "billete_50", 10000: "billete_100", 20000: "billete_200" };

  reg("ropa", "jpg", [
    ["polera", "Polera", "👕", "Polera (camiseta) de manga corta de un solo color, estirada, fondo blanco"],
    ["camisa", "Camisa", "👔", "Camisa de vestir de manga larga, doblada o colgada, fondo blanco"],
    ["chompa", "Chompa", "🧶", "Chompa de lana (suéter), fondo blanco"],
    ["casaca", "Casaca", "🧥", "Casaca abrigadora, fondo blanco"],
    ["impermeable", "Impermeable", "🦺", "Impermeable o poncho de lluvia, fondo blanco"],
    ["pantalon", "Pantalón", "👖", "Pantalón jean largo, fondo blanco"],
    ["short", "Short", "🩳", "Short corto, fondo blanco"],
    ["falda", "Falda", "👗", "Falda sencilla, fondo blanco"],
    ["vestido", "Vestido", "👗", "Vestido de fiesta sencillo, fondo blanco"],
    ["pijama", "Pijama", "🛌", "Pijama de dos piezas doblada, fondo blanco"],
    ["buzo", "Buzo deportivo", "🏃", "Buzo deportivo (conjunto de chaqueta y pantalón), fondo blanco"],
    ["terno", "Terno", "🤵", "Terno o saco formal colgado, fondo blanco"],
    ["uniforme_trabajo", "Uniforme de trabajo", "🦺", "Uniforme de trabajo (mandil o chaleco), fondo blanco"],
    ["zapatillas", "Zapatillas", "👟", "Par de zapatillas deportivas, fondo blanco"],
    ["zapatos", "Zapatos", "👞", "Par de zapatos de vestir, fondo blanco"],
    ["botas", "Botas", "🥾", "Par de botas de lluvia o abrigo, fondo blanco"],
    ["sandalias", "Sandalias", "🩴", "Par de sandalias, fondo blanco"],
    ["pantuflas", "Pantuflas", "🥿", "Par de pantuflas, fondo blanco"],
    ["calcetines", "Calcetines", "🧦", "Par de calcetines, fondo blanco"],
    ["calcetin_azul", "Calcetín azul", "🧦", "Un calcetín azul liso, fondo blanco"],
    ["calcetin_rayas", "Calcetín de rayas", "🧦", "Un calcetín de rayas, fondo blanco"],
    ["calcetin_puntos", "Calcetín de puntos", "🧦", "Un calcetín de puntos, fondo blanco"],
    ["calcetin_verde", "Calcetín verde", "🧦", "Un calcetín verde liso, fondo blanco"],
    ["gorro_lana", "Gorro de lana", "🧢", "Gorro de lana (chullo), fondo blanco"],
    ["gorra", "Gorra para el sol", "🧢", "Gorra con visera, fondo blanco"],
    ["bufanda", "Bufanda", "🧣", "Bufanda de lana, fondo blanco"],
    ["guantes", "Guantes", "🧤", "Par de guantes de lana, fondo blanco"],
    ["paraguas", "Paraguas", "☂️", "Paraguas abierto, fondo blanco"],
    ["lentes_sol", "Lentes de sol", "🕶️", "Lentes de sol, fondo blanco"],
    ["ropa_bano", "Ropa de baño", "🩱", "Ropa de baño, fondo blanco"],
    ["boton", "Botón", "🔘", "Primer plano de una camisa con botones"],
    ["cierre", "Cierre", "🧥", "Primer plano de un cierre de casaca"],
    ["cordones", "Cordones", "👟", "Zapatilla con cordones sueltos"]
  ]);

  reg("alimentos", "jpg", [
    ["pan", "Pan", "🍞", "Pan francés, fondo blanco"],
    ["leche", "Leche", "🥛", "Caja o tarro de leche sin marca visible"],
    ["huevo", "Huevos", "🥚", "Huevos en un plato, fondo blanco"],
    ["arroz", "Arroz", "🍚", "Bolsa de arroz de 1 kilo sin marca visible"],
    ["azucar", "Azúcar", "🧂", "Bolsa de azúcar sin marca visible"],
    ["aceite", "Aceite", "🫒", "Botella de aceite sin marca visible"],
    ["fideos", "Fideos", "🍝", "Paquete de fideos, fondo blanco"],
    ["atun", "Lata de atún", "🥫", "Lata de atún sin marca visible"],
    ["galletas", "Galletas", "🍪", "Paquete de galletas, fondo blanco"],
    ["agua", "Agua", "💧", "Botella de agua sin marca visible"],
    ["yogur", "Yogur", "🥤", "Botella de yogur sin marca visible"],
    ["queso", "Queso", "🧀", "Trozo de queso fresco, fondo blanco"],
    ["manzana", "Manzana", "🍎", "Una manzana roja, fondo blanco"],
    ["platano", "Plátano", "🍌", "Un plátano, fondo blanco"],
    ["naranja", "Naranja", "🍊", "Una naranja, fondo blanco"],
    ["uva", "Uvas", "🍇", "Racimo de uvas, fondo blanco"],
    ["sandia", "Sandía", "🍉", "Tajada de sandía, fondo blanco"],
    ["kiwi", "Kiwi", "🥝", "Kiwi partido, fondo blanco"],
    ["palta", "Palta", "🥑", "Palta partida, fondo blanco"],
    ["papa", "Papa", "🥔", "Papas, fondo blanco"],
    ["tomate", "Tomate", "🍅", "Un tomate, fondo blanco"],
    ["cebolla", "Cebolla", "🧅", "Una cebolla roja, fondo blanco"],
    ["zanahoria", "Zanahoria", "🥕", "Zanahorias, fondo blanco"],
    ["choclo", "Choclo", "🌽", "Un choclo, fondo blanco"],
    ["pollo", "Pollo", "🍗", "Presa de pollo cruda en bandeja"],
    ["pescado", "Pescado", "🐟", "Pescado fresco en bandeja"],
    ["helado", "Helado", "🍦", "Helado en cono, fondo blanco"],
    ["wantan", "Wantán", "🥟", "Wantanes fritos en un plato"],
    ["sandwich", "Sándwich", "🥪", "Sándwich de queso en un plato"],
    ["ensalada", "Ensalada de frutas", "🥗", "Ensalada de frutas en un tazón"],
    ["gaseosa", "Gaseosa", "🥤", "Botella de gaseosa sin marca visible"],
    ["menu", "Plato de comida", "🍛", "Plato de almuerzo (menú)"]
  ]);

  reg("lugares", "jpg", [
    ["paradero", "Paradero de bus", "🚏", "Paradero de bus en una calle de Perú"],
    ["bus", "Bus", "🚌", "Bus urbano de transporte público, de costado"],
    ["mototaxi", "Mototaxi", "🛺", "Mototaxi estacionado"],
    ["taxi", "Taxi", "🚕", "Taxi con su letrero en el techo"],
    ["bodega", "Bodega", "🏪", "Bodega de barrio, vista de frente"],
    ["mercado", "Mercado", "🧺", "Puesto de frutas en un mercado"],
    ["centro_salud", "Centro de salud", "🏥", "Fachada de un centro de salud"],
    ["farmacia", "Farmacia", "💊", "Fachada de una farmacia (sin marca)"],
    ["comisaria", "Comisaría", "👮", "Fachada de una comisaría"],
    ["bomberos", "Estación de bomberos", "🚒", "Estación de bomberos con camión"],
    ["colegio", "Colegio", "🏫", "Fachada de un colegio"],
    ["parque", "Parque", "🌳", "Parque con árboles y bancas"],
    ["banco", "Banco", "🏦", "Fachada de una agencia bancaria sin logos"],
    ["casa", "Casa", "🏠", "Fachada de una casa"],
    ["isla", "Isla", "🏝️", "Isla pequeña en el mar"],
    ["calle", "Calle", "🛣️", "Calle con vereda y pista"],
    ["esquina", "Esquina", "🚸", "Esquina con cruce peatonal"],
    ["trabajo", "Lugar de trabajo", "🏢", "Entrada de un lugar de trabajo"],
    ["cocina_lugar", "Cocina", "🍳", "Cocina de una casa, ordenada"],
    ["bano_lugar", "Baño", "🚽", "Baño de una casa, ordenado"],
    ["dormitorio", "Dormitorio", "🛏️", "Dormitorio con cama tendida"]
  ]);

  reg("senales", "jpg", [
    ["pare", "Señal de PARE", () => dibSenal("octogono", "#c62828", "", "PARE"), "Señal de tránsito PARE en la calle"],
    ["ceda_paso", "Señal de CEDA EL PASO", () => dibSenal("triangulo-inv", "#c62828", "", "CEDA", "#c62828"), "Señal CEDA EL PASO"],
    ["semaforo_rojo", "Semáforo en rojo", () => dibSemaforo("rojo"), "Semáforo vehicular con luz roja encendida"],
    ["semaforo_ambar", "Semáforo en ámbar", () => dibSemaforo("ambar"), "Semáforo vehicular con luz ámbar encendida"],
    ["semaforo_verde", "Semáforo en verde", () => dibSemaforo("verde"), "Semáforo vehicular con luz verde encendida"],
    ["peaton_rojo", "Semáforo peatonal en rojo: espera", () => dibSemaforo("rojo", true), "Semáforo peatonal con la figura roja (quieta)"],
    ["peaton_verde", "Semáforo peatonal en verde: cruza", () => dibSemaforo("verde", true), "Semáforo peatonal con la figura verde (caminando)"],
    ["paso_peatonal", "Paso peatonal o cebra", () => dibPeatonal(), "Paso peatonal (cebra) visto desde la vereda"],
    ["senal_paradero", "Señal de paradero", () => dibSenal("cuadro", "#1565c0", "🚌", "PARADERO"), "Señal azul de paradero de bus"],
    ["salida", "Señal de salida", () => dibSenal("cuadro", "#1b7a3a", "🏃", "SALIDA"), "Señal verde de SALIDA"],
    ["zona_segura", "Zona segura en caso de sismo", () => dibSenal("cuadro", "#1b7a3a", "🟢", "ZONA SEGURA"), "Señal verde ZONA SEGURA EN CASO DE SISMO"],
    ["punto_reunion", "Punto de reunión", () => dibSenal("cuadro", "#1b7a3a", "👨‍👩‍👧", "REUNIÓN"), "Señal verde PUNTO DE REUNIÓN"],
    ["extintor", "Extintor", () => dibSenal("cuadro", "#c62828", "🧯", "EXTINTOR"), "Señal roja de extintor"],
    ["peligro_electrico", "Peligro: electricidad", () => dibSenal("triangulo", "#f2b705", "⚡", "", "#222"), "Señal amarilla de RIESGO ELÉCTRICO"],
    ["piso_mojado", "Cuidado: piso mojado", () => dibSenal("triangulo", "#f2b705", "🫗", "", "#222"), "Cartel amarillo de PISO MOJADO"],
    ["no_pasar", "Prohibido pasar", () => dibSenal("circulo", "#c62828", "🚷", ""), "Señal PROHIBIDO EL PASO"],
    ["no_fumar", "Prohibido fumar", () => dibSenal("circulo", "#c62828", "🚭", ""), "Señal PROHIBIDO FUMAR"],
    ["bano", "Baño", () => dibSenal("cuadro", "#1565c0", "🚻", "BAÑO"), "Señal de BAÑO (SS.HH.)"],
    ["hospital", "Hospital", () => dibSenal("cuadro", "#1565c0", "🏥", "HOSPITAL"), "Señal azul de HOSPITAL"],
    ["zona_escolar", "Zona escolar", () => dibSenal("rombo", "#f2b705", "🚸", "", "#222"), "Señal amarilla de ZONA ESCOLAR"],
    ["peligro", "Peligro", () => dibSenal("triangulo", "#f2b705", "⚠️", "", "#222"), "Señal amarilla de PELIGRO"],
    ["silla_ruedas", "Accesible", () => dibSenal("cuadro", "#1565c0", "♿", ""), "Señal de acceso para silla de ruedas"]
  ]);

  reg("objetos", "jpg", [
    ["jabon", "Jabón", "🧼", "Jabón en barra, fondo blanco"],
    ["cepillo", "Cepillo de dientes", "🪥", "Cepillo de dientes, fondo blanco"],
    ["pasta", "Pasta dental", "🦷", "Tubo de pasta dental sin marca"],
    ["toalla", "Toalla", "🧻", "Toalla doblada, fondo blanco"],
    ["champu", "Champú", "🧴", "Frasco de champú sin marca"],
    ["peine", "Peine", "🪮", "Peine, fondo blanco"],
    ["desodorante", "Desodorante", "🧴", "Desodorante sin marca"],
    ["papel", "Papel higiénico", "🧻", "Rollo de papel higiénico"],
    ["afeitadora", "Máquina de afeitar", "🪒", "Máquina de afeitar, fondo blanco"],
    ["toalla_higienica", "Toalla higiénica", "🩹", "Paquete de toallas higiénicas sin marca"],
    ["escoba", "Escoba", "🧹", "Escoba, fondo blanco"],
    ["recogedor", "Recogedor", "🗑️", "Recogedor de basura, fondo blanco"],
    ["trapeador", "Trapeador", "🧽", "Trapeador con balde"],
    ["balde", "Balde", "🪣", "Balde, fondo blanco"],
    ["detergente", "Detergente", "🫧", "Bolsa de detergente sin marca"],
    ["lejia", "Lejía", "🧪", "Botella de lejía sin marca"],
    ["tacho", "Tacho de basura", "🗑️", "Tacho de basura con tapa"],
    ["plancha", "Plancha", "♨️", "Plancha de ropa, fondo blanco"],
    ["lavadora", "Lavadora", "🫧", "Lavadora, de frente"],
    ["tendedero", "Tendedero", "🧺", "Ropa colgada en un tendedero"],
    ["gancho", "Gancho de ropa", "🪝", "Gancho para colgar ropa"],
    ["ropero", "Ropero", "🚪", "Ropero abierto con ropa doblada"],
    ["cocina", "Cocina a gas", "🔥", "Cocina a gas con hornillas"],
    ["olla", "Olla", "🍲", "Olla, fondo blanco"],
    ["cuchillo", "Cuchillo", "🔪", "Cuchillo de cocina, fondo blanco"],
    ["tabla", "Tabla de picar", "🪵", "Tabla de picar, fondo blanco"],
    ["plato", "Plato", "🍽️", "Plato, fondo blanco"],
    ["vaso", "Vaso", "🥛", "Vaso de vidrio, fondo blanco"],
    ["taza", "Taza", "☕", "Taza, fondo blanco"],
    ["microondas", "Microondas", "📦", "Horno microondas, de frente"],
    ["refrigeradora", "Refrigeradora", "🧊", "Refrigeradora, de frente"],
    ["licuadora", "Licuadora", "🥤", "Licuadora, fondo blanco"],
    ["hervidor", "Hervidor", "🫖", "Hervidor eléctrico, fondo blanco"],
    ["enchufe", "Enchufe", "🔌", "Enchufe de pared"],
    ["foco", "Foco", "💡", "Foco, fondo blanco"],
    ["celular", "Celular", "📱", "Celular sencillo con la pantalla encendida"],
    ["cargador", "Cargador", "🔌", "Cargador de celular, fondo blanco"],
    ["reloj", "Reloj", "⏰", "Reloj despertador de agujas"],
    ["calendario", "Calendario", "📅", "Calendario de pared"],
    ["lapiz", "Lápiz", "✏️", "Lápiz, fondo blanco"],
    ["cuaderno", "Cuaderno", "📓", "Cuaderno, fondo blanco"],
    ["mochila", "Mochila", "🎒", "Mochila, fondo blanco"],
    ["llaves", "Llaves", "🔑", "Llaves de casa, fondo blanco"],
    ["dni", "DNI", "🪪", "DNI de muestra (no real) o pictograma de documento de identidad"],
    ["tijeras", "Tijeras", "✂️", "Tijeras, fondo blanco"],
    ["fosforos", "Fósforos", "🔥", "Caja de fósforos"],
    ["medicina", "Medicinas", "💊", "Caja de pastillas sin marca"],
    ["termometro", "Termómetro", "🌡️", "Termómetro digital, fondo blanco"],
    ["botiquin", "Botiquín", "🩹", "Botiquín de primeros auxilios"],
    ["mesa", "Mesa", "🪑", "Mesa de madera, fondo blanco"],
    ["silla", "Silla", "🪑", "Silla, fondo blanco"],
    ["cama", "Cama", "🛏️", "Cama tendida"],
    ["televisor", "Televisor", "📺", "Televisor, de frente"],
    ["pelota", "Pelota", "⚽", "Pelota, fondo blanco"],
    ["xilofono", "Xilófono", "🎹", "Xilófono de juguete, fondo blanco"],
    ["regalo", "Regalo", "🎁", "Caja de regalo, fondo blanco"],
    ["bolsa", "Bolsa de compras", "🛍️", "Bolsa reutilizable de compras"],
    ["carrito", "Canasta de compras", "🧺", "Canasta de compras vacía"],
    ["computadora", "Computadora", "💻", "Computadora portátil, fondo blanco"],
    ["caja", "Caja", "📦", "Caja de cartón, fondo blanco"],
    ["guantes_limpieza", "Guantes de limpieza", "🧤", "Guantes de goma para limpiar"],
    ["documento", "Documento", "📄", "Hoja de papel con texto"],
    ["boleta", "Boleta", "🧾", "Boleta de compra de una bodega"],
    ["tarjeta_cita", "Tarjeta de cita", "📋", "Carné o tarjeta de citas de un centro de salud"],
    ["silbato", "Silbato", "📣", "Silbato, fondo blanco"]
  ]);

  reg("animales", "jpg", [
    ["perro", "Perro", "🐶", "Perro sentado, fondo limpio"],
    ["gato", "Gato", "🐱", "Gato sentado, fondo limpio"],
    ["vaca", "Vaca", "🐮", "Vaca en el campo"],
    ["gallo", "Gallo", "🐓", "Gallo de pie"],
    ["pato", "Pato", "🦆", "Pato, fondo limpio"],
    ["oveja", "Oveja", "🐑", "Oveja, fondo limpio"],
    ["caballo", "Caballo", "🐴", "Caballo de costado"],
    ["cerdo", "Chancho", "🐷", "Chancho, fondo limpio"],
    ["pajaro", "Pájaro", "🐦", "Pájaro en una rama"],
    ["leon", "León", "🦁", "León, fondo limpio"],
    ["rana", "Rana", "🐸", "Rana verde"],
    ["llama", "Llama", "🦙", "Llama peruana de cuerpo entero"],
    ["cuy", "Cuy", "🐹", "Cuy, fondo limpio"],
    ["abeja", "Abeja", "🐝", "Abeja sobre una flor"],
    ["pez", "Pez", "🐠", "Pez de colores"],
    ["mono", "Mono", "🐵", "Mono, fondo limpio"],
    ["burro", "Burro", "🫏", "Burro, fondo limpio"],
    ["nandu", "Ñandú", "🐦", "Ñandú de cuerpo entero"],
    ["oso", "Oso", "🐻", "Oso, fondo limpio"],
    ["elefante", "Elefante", "🐘", "Elefante, fondo limpio"],
    ["raton", "Ratón", "🐭", "Ratón, fondo limpio"],
    ["tortuga", "Tortuga", "🐢", "Tortuga, fondo limpio"],
    ["mariposa", "Mariposa", "🦋", "Mariposa, fondo limpio"],
    ["serpiente", "Serpiente", "🐍", "Serpiente, fondo limpio"]
  ]);

  reg("personas", "png", [
    ["policia", "Policía", "👮", "Pictograma ARASAAC: policía"],
    ["bombero", "Bombero", "🧑‍🚒", "Pictograma ARASAAC: bombero"],
    ["doctora", "Doctora", "🧑‍⚕️", "Pictograma ARASAAC: médico"],
    ["enfermera", "Enfermera", "👩‍⚕️", "Pictograma ARASAAC: enfermera"],
    ["vendedor", "Vendedor", "🧑‍💼", "Pictograma ARASAAC: vendedor"],
    ["cajera", "Cajera", "👩‍💼", "Pictograma ARASAAC: cajero"],
    ["chofer", "Chofer", "🧑‍✈️", "Pictograma ARASAAC: conductor de bus"],
    ["profesora", "Profesora", "👩‍🏫", "Pictograma ARASAAC: profesora"],
    ["familia", "Mi familia", "👨‍👩‍👧", "Pictograma ARASAAC: familia"],
    ["mama", "Mamá", "👩", "Pictograma ARASAAC: madre"],
    ["papa_persona", "Papá", "👨", "Pictograma ARASAAC: padre"],
    ["abuelo", "Abuelo", "👴", "Pictograma ARASAAC: abuelo"],
    ["amigo", "Amigo o amiga", "🧑‍🤝‍🧑", "Pictograma ARASAAC: amigos"],
    ["desconocido", "Persona desconocida", "🕴️", "Pictograma ARASAAC: desconocido"],
    ["jefa", "Jefa o jefe", "🧑‍💼", "Pictograma ARASAAC: jefe"],
    ["companero", "Compañero de trabajo", "🧑‍🔧", "Pictograma ARASAAC: compañero de trabajo"],
    ["vigilante", "Vigilante", "💂", "Pictograma ARASAAC: vigilante"],
    ["nino", "Niño", "🧒", "Pictograma ARASAAC: niño"],
    ["joven", "Joven", "🧑", "Pictograma ARASAAC: adolescente"],
    ["adulto", "Persona adulta", "🧑‍🦱", "Pictograma ARASAAC: persona adulta"]
  ]);

  reg("pictogramas", "png", [
    ["feliz", "Feliz", "😊", "Pictograma ARASAAC: contento"],
    ["triste", "Triste", "😢", "Pictograma ARASAAC: triste"],
    ["enojado", "Enojado", "😠", "Pictograma ARASAAC: enfadado"],
    ["asustado", "Asustado", "😨", "Pictograma ARASAAC: miedo"],
    ["sorprendido", "Sorprendido", "😮", "Pictograma ARASAAC: sorprendido"],
    ["tranquilo", "Tranquilo", "😌", "Pictograma ARASAAC: tranquilo"],
    ["cansado", "Cansado", "🥱", "Pictograma ARASAAC: cansado"],
    ["nervioso", "Nervioso", "😬", "Pictograma ARASAAC: nervioso"],
    ["avergonzado", "Con vergüenza", "😳", "Pictograma ARASAAC: vergüenza"],
    ["frio", "Hace frío", "🥶", "Pictograma ARASAAC: frío"],
    ["calor", "Hace calor", "☀️", "Pictograma ARASAAC: calor"],
    ["lluvia", "Está lloviendo", "🌧️", "Pictograma ARASAAC: llover"],
    ["fiesta", "Fiesta", "🎉", "Pictograma ARASAAC: fiesta"],
    ["deporte", "Hacer deporte", "⚽", "Pictograma ARASAAC: hacer deporte"],
    ["dormir", "Dormir", "😴", "Pictograma ARASAAC: dormir"],
    ["despertar", "Despertarse", "⏰", "Pictograma ARASAAC: despertarse"],
    ["lavar_manos", "Lavarse las manos", "🧼", "Pictograma ARASAAC: lavarse las manos"],
    ["mojar_manos", "Mojarse las manos", "🚰", "Pictograma ARASAAC: abrir el caño"],
    ["frotar", "Frotar las manos", "🤲", "Pictograma ARASAAC: frotar las manos"],
    ["enjuagar", "Enjuagar", "💧", "Pictograma ARASAAC: enjuagar"],
    ["secar", "Secarse", "🧻", "Pictograma ARASAAC: secarse las manos"],
    ["cepillarse", "Cepillarse los dientes", "🪥", "Pictograma ARASAAC: lavarse los dientes"],
    ["banarse", "Bañarse", "🚿", "Pictograma ARASAAC: ducharse"],
    ["vestirse", "Vestirse", "👕", "Pictograma ARASAAC: vestirse"],
    ["desayunar", "Desayunar", "🥣", "Pictograma ARASAAC: desayunar"],
    ["almorzar", "Almorzar", "🍛", "Pictograma ARASAAC: comer"],
    ["cenar", "Cenar", "🍲", "Pictograma ARASAAC: cenar"],
    ["ir_colegio", "Ir al colegio", "🏫", "Pictograma ARASAAC: ir al colegio"],
    ["trabajar", "Trabajar", "🧑‍🔧", "Pictograma ARASAAC: trabajar"],
    ["cocinar", "Cocinar", "🍳", "Pictograma ARASAAC: cocinar"],
    ["limpiar", "Limpiar", "🧽", "Pictograma ARASAAC: limpiar"],
    ["barrer", "Barrer", "🧹", "Pictograma ARASAAC: barrer"],
    ["cruzar", "Cruzar la calle", "🚶", "Pictograma ARASAAC: cruzar"],
    ["esperar", "Esperar", "✋", "Pictograma ARASAAC: esperar"],
    ["mirar", "Mirar a los lados", "👀", "Pictograma ARASAAC: mirar"],
    ["pedir_ayuda", "Pedir ayuda", "🙋", "Pictograma ARASAAC: pedir ayuda"],
    ["llamar", "Llamar por teléfono", "📞", "Pictograma ARASAAC: llamar por teléfono"],
    ["pagar", "Pagar", "💵", "Pictograma ARASAAC: pagar"],
    ["comprar", "Comprar", "🛒", "Pictograma ARASAAC: comprar"],
    ["leer", "Leer", "📖", "Pictograma ARASAAC: leer"],
    ["escribir", "Escribir", "✍️", "Pictograma ARASAAC: escribir"],
    ["contar", "Contar", "🔢", "Pictograma ARASAAC: contar"],
    ["jugar", "Jugar", "🎲", "Pictograma ARASAAC: jugar"],
    ["puzzle", "Rompecabezas", "🧩", "Ilustración: pieza de rompecabezas"],
    ["cartas", "Juego de memoria", "🃏", "Ilustración: cartas de memoria"],
    ["pinturas", "Pinturas", "🎨", "Ilustración: paleta de pinturas"],
    ["laberinto_ic", "Laberinto", "🌀", "Ilustración: laberinto"],
    ["si", "Sí", "👍", "Pictograma ARASAAC: sí"],
    ["no", "No", "✋", "Pictograma ARASAAC: no"],
    ["seguro", "Seguro", "✅", "Pictograma ARASAAC: seguro"],
    ["peligro_pic", "Peligro", "⚠️", "Pictograma ARASAAC: peligro"],
    ["manana", "Mañana", "🌅", "Pictograma ARASAAC: mañana"],
    ["tarde", "Tarde", "🌇", "Pictograma ARASAAC: tarde"],
    ["noche", "Noche", "🌙", "Pictograma ARASAAC: noche"],
    ["contrasena", "Contraseña", "🔒", "Pictograma ARASAAC: contraseña"],
    ["mensaje", "Mensaje", "💬", "Pictograma ARASAAC: mensaje"],
    ["foto", "Foto", "📷", "Pictograma ARASAAC: foto"],
    ["internet", "Internet", "🌐", "Pictograma ARASAAC: internet"],
    ["abrazo", "Abrazo", "🤗", "Pictograma ARASAAC: abrazar"],
    ["limite", "Decir que no", "🛑", "Pictograma ARASAAC: parar / no"],
    ["hablar", "Conversar", "🗣️", "Pictograma ARASAAC: hablar"],
    ["escuchar", "Escuchar", "👂", "Pictograma ARASAAC: escuchar"],
    ["incendio", "Incendio", "🔥", "Pictograma ARASAAC: incendio"],
    ["sismo", "Sismo", "🫨", "Pictograma ARASAAC: terremoto"],
    ["accidente", "Accidente", "🚑", "Pictograma ARASAAC: accidente"],
    ["robo", "Robo", "🦹", "Pictograma ARASAAC: robar"],
    ["dolor", "Dolor", "🤕", "Pictograma ARASAAC: dolor"],
    ["enfermo", "Enfermo", "🤒", "Pictograma ARASAAC: estar enfermo"],
    ["perdido", "Estar perdido", "❓", "Pictograma ARASAAC: perdido"],
    ["derechos", "Mis derechos", "⚖️", "Pictograma ARASAAC: derechos"],
    ["decidir", "Decidir", "🤔", "Pictograma ARASAAC: decidir"],
    ["entrevista", "Entrevista", "🤝", "Pictograma ARASAAC: entrevista de trabajo"],
    ["puntual", "Llegar a tiempo", "⏱️", "Pictograma ARASAAC: puntual"],
    ["tarea", "Tarea", "📋", "Pictograma ARASAAC: tarea"],
    ["ordenar", "Ordenar", "🗂️", "Pictograma ARASAAC: ordenar"],
    ["guardar", "Guardar", "📥", "Pictograma ARASAAC: guardar"],
    ["lavar_ropa", "Lavar la ropa", "🫧", "Pictograma ARASAAC: lavar la ropa"],
    ["tender", "Tender la ropa", "🧺", "Pictograma ARASAAC: tender la ropa"],
    ["doblar", "Doblar la ropa", "👚", "Pictograma ARASAAC: doblar la ropa"],
    ["separar", "Separar la ropa", "🧦", "Pictograma ARASAAC: separar"],
    ["cerebro", "Cerebro", "🧠", "Ilustración: cerebro"],
    ["corazon", "Corazón", "❤️", "Ilustración: corazón"],
    ["pulmones", "Pulmones", "🫁", "Ilustración: pulmones"],
    ["estomago", "Estómago", "🍽️", "Ilustración: estómago"],
    ["huesos", "Huesos", "🦴", "Ilustración: huesos"],
    ["ojo", "Ojos: la vista", "👀", "Pictograma ARASAAC: ver"],
    ["oido", "Oídos: el oído", "👂", "Pictograma ARASAAC: oír"],
    ["nariz", "Nariz: el olfato", "👃", "Pictograma ARASAAC: oler"],
    ["lengua", "Lengua: el gusto", "👅", "Pictograma ARASAAC: saborear"],
    ["mano", "Manos: el tacto", "✋", "Pictograma ARASAAC: tocar"],
    ["pie", "Pie", "🦶", "Pictograma ARASAAC: pie"],
    ["semilla", "Semilla", "🌰", "Ilustración: semilla"],
    ["brote", "Brote", "🌱", "Ilustración: brote"],
    ["planta", "Planta", "🌿", "Ilustración: planta joven"],
    ["flor", "Flor", "🌻", "Ilustración: girasol"],
    ["arbol", "Árbol", "🌳", "Ilustración: árbol"],
    ["sol_cielo", "Sol", "☀️", "Ilustración: sol"],
    ["luna", "Luna", "🌙", "Ilustración: luna"],
    ["nube", "Nube", "☁️", "Ilustración: nube"],
    ["piedra", "Piedra", "🪨", "Ilustración: piedra"],
    ["agua_vida", "Agua", "💧", "Ilustración: gota de agua"],
    ["leer_cuento", "Cuento", "📚", "Ilustración: libros"],
    ["vencido", "Vencido", "🚫", "Pictograma: producto vencido"],
    ["horario", "Horario", "🕒", "Pictograma ARASAAC: horario"],
    ["semana", "Semana", "🗓️", "Pictograma ARASAAC: semana"],
    ["ahorrar", "Ahorrar", "🐷", "Pictograma ARASAAC: ahorrar"],
    ["voto", "Votar", "🗳️", "Pictograma ARASAAC: votar"],
    ["ajuste", "Pedir un apoyo", "🤝", "Pictograma ARASAAC: ayudar"]
  ]);

  /* ---------- Uso ---------- */
  const cachePH = {};
  const faltan = new Set(); // fotos que no existen todavía (para no pedirlas otra vez)
  A.placeholder = function (id) {
    if (cachePH[id]) return cachePH[id];
    const im = A.IMG[id];
    let s;
    if (!im) s = dibEmoji(id, "#f3f5f7");
    else if (typeof im.d === "function") s = im.d();
    else s = dibEmoji(im.d, FONDOS[im.carpeta] || "#f3f5f7");
    return (cachePH[id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s));
  };
  /** Imagen con foto real si existe y dibujo temporal si no. Acepta id del registro o un emoji. */
  A.img = function (id, opc = {}) {
    const im = A.IMG[id];
    const alt = opc.alt != null ? opc.alt : im ? im.alt : "";
    const e = A.el("img", { class: "pic " + (opc.cls || ""), alt, draggable: "false", decoding: "async" });
    if (opc.decorativa) { e.alt = ""; e.setAttribute("aria-hidden", "true"); }
    if (!im) { e.src = A.placeholder(id); return e; }
    if (faltan.has(im.f)) { e.src = A.placeholder(id); e.classList.add("temporal"); return e; }
    e.onerror = () => { e.onerror = null; faltan.add(im.f); e.src = A.placeholder(id); e.classList.add("temporal"); };
    e.src = "imagenes/" + im.f;
    return e;
  };
  /** Dibujo SVG de un reloj de agujas */
  A.relojSVG = function (h, m, tam = 200) {
    const ah = ((h % 12) + m / 60) * 30, am = m * 6;
    let marcas = "";
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      marcas += `<text x='${100 + 72 * Math.cos(a)}' y='${100 + 72 * Math.sin(a)}' font-size='20' font-weight='700' font-family='Arial' text-anchor='middle' dominant-baseline='central' fill='#1d2b38'>${i}</text>`;
    }
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 88 : 84;
      marcas += `<line x1='${100 + r1 * Math.sin(a)}' y1='${100 - r1 * Math.cos(a)}' x2='${100 + 92 * Math.sin(a)}' y2='${100 - 92 * Math.cos(a)}' stroke='#6b7a88' stroke-width='${i % 5 ? 1 : 3}'/>`;
    }
    return `<svg viewBox='0 0 200 200' width='${tam}' height='${tam}' role='img' aria-label='Reloj que marca las ${h} y ${m}'>` +
      `<circle cx='100' cy='100' r='96' fill='#fff' stroke='#1d5a8a' stroke-width='6'/>${marcas}` +
      `<line class='aguja-h' x1='100' y1='100' x2='100' y2='52' stroke='#1d2b38' stroke-width='9' stroke-linecap='round' transform='rotate(${ah} 100 100)'/>` +
      `<line class='aguja-m' x1='100' y1='100' x2='100' y2='26' stroke='#2a7fc0' stroke-width='6' stroke-linecap='round' transform='rotate(${am} 100 100)'/>` +
      `<circle cx='100' cy='100' r='7' fill='#1d2b38'/></svg>`;
  };
})();

/* ---- Imágenes para "Pongo la mesa" (vista desde arriba) ---- */
(function () {
  "use strict";
  const A = window.A;
  const svg = (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">${c}</svg>`;
  const plata = "fill='#d7dde3' stroke='#7d8994' stroke-width='3'";
  const lista = [
    ["mesa_plato", "Plato", () => svg("<circle cx='60' cy='60' r='54' fill='#fff' stroke='#9fb3c4' stroke-width='4'/><circle cx='60' cy='60' r='36' fill='#f4f8fb' stroke='#c7d4df' stroke-width='3'/>"), "Plato blanco visto desde arriba, fondo blanco"],
    ["mesa_tenedor", "Tenedor", () => svg(`<rect x='55' y='48' width='10' height='68' rx='5' ${plata}/><path d='M42 6 L42 40 Q42 54 60 54 Q78 54 78 40 L78 6' fill='none' stroke='#7d8994' stroke-width='5'/><path d='M54 6 V40 M66 6 V40' stroke='#7d8994' stroke-width='5'/>`), "Tenedor visto desde arriba, fondo blanco"],
    ["mesa_cuchillo", "Cuchillo de mesa", () => svg(`<rect x='54' y='62' width='12' height='54' rx='6' fill='#8a5a2b'/><path d='M54 64 L54 14 Q60 2 68 12 L66 64Z' ${plata}/>`), "Cuchillo de mesa (sin punta) visto desde arriba, fondo blanco"],
    ["mesa_cuchara", "Cuchara", () => svg(`<ellipse cx='60' cy='30' rx='20' ry='27' ${plata}/><rect x='55' y='54' width='10' height='62' rx='5' ${plata}/>`), "Cuchara vista desde arriba, fondo blanco"],
    ["mesa_vaso", "Vaso", () => svg("<circle cx='60' cy='60' r='40' fill='#d8f0ff' stroke='#5aa0d0' stroke-width='5'/><circle cx='60' cy='60' r='28' fill='#a8dcff' opacity='.7'/><ellipse cx='48' cy='46' rx='8' ry='5' fill='#fff' opacity='.8'/>"), "Vaso con agua visto desde arriba, fondo blanco"],
    ["mesa_servilleta", "Servilleta", () => svg("<rect x='26' y='14' width='68' height='92' rx='6' fill='#ffe08a' stroke='#d4a92a' stroke-width='4'/><line x1='60' y1='14' x2='60' y2='106' stroke='#d4a92a' stroke-width='3' stroke-dasharray='6 6'/>"), "Servilleta doblada, fondo blanco"],
    ["mesa_taza", "Taza", () => svg("<circle cx='54' cy='62' r='38' fill='#fff' stroke='#e07a5f' stroke-width='6'/><circle cx='54' cy='62' r='26' fill='#8b5a2b'/><rect x='90' y='54' width='24' height='16' rx='8' fill='#fff' stroke='#e07a5f' stroke-width='5'/>"), "Taza vista desde arriba, fondo blanco"],
    ["mesa_platito", "Platito para el pan", () => svg("<circle cx='60' cy='60' r='44' fill='#fff' stroke='#9fb3c4' stroke-width='4'/><ellipse cx='60' cy='60' rx='26' ry='18' fill='#e5b06a' stroke='#a8712c' stroke-width='3'/>"), "Platito con un pan, fondo blanco"]
  ];
  lista.forEach(([id, alt, d, desc]) => { A.IMG[id] = { f: "objetos/" + id + ".png", alt, d, desc, carpeta: "objetos" }; });
})();
