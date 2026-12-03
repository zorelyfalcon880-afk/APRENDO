# Qué cambió en APRENDO (versión 3)

## Lo que se hizo

**Motor de ejercicios.** Ya no hay preguntas fijas. Cada actividad tiene un banco de 30 ejercicios o más, que se mezcla y no repite hasta agotarse; muchos bancos se generan al azar (dinero, números, hora, calendario, juegos), así que nunca se acaban. Hay tres niveles: se sube tras 3 aciertos seguidos sin ayuda y se baja tras 3 errores. Siempre están los botones Pista, Escuchar, Otra vez y Siguiente. La pista primero da una ayuda hablada y, si se vuelve a tocar, hace brillar la respuesta. Las respuestas se mezclan siempre y se puede elegir 2 o 3 opciones. Los errores se muestran en ámbar con frases amables, nunca en rojo, y se puede reintentar sin límite.

**Accesibilidad.** Letra base de 22 px y ningún texto menor a 18 px. El botón de tamaño cambia la letra de toda la página (normal, grande y extra grande). Hay alto contraste, voz lenta o normal, elección de voz (busca primero es-PE y es-419), lectura automática de la pregunta, y se pueden quitar animaciones y sonidos. Todo funciona con teclado, y arrastrar también se puede hacer tocando el objeto y luego el lugar.

**Navegación.** Barra fija con Volver, Inicio, Logros, Ajustes y Salir en todas las pantallas. El botón atrás del celular también funciona. APRENDO recuerda la última actividad y el nivel, y muestra «Continuar donde me quedé». Las tres secciones que estaban ocultas ahora son el menú principal: Aprendo y comprendo, Mi vida diaria y Practico jugando.

**Contenido.** Son 81 actividades en total, separadas por edad: 62 para niños, 62 para adolescentes y 72 para adultos (algunas se comparten con lenguaje adaptado). Incluye abecedario con sonido, trazar con el dedo, armar palabras, sílabas, mi nombre, sopa de letras, cuentos con preguntas propias de cada historia, monedas y billetes peruanos, pagar arrastrando, dar vuelto como cajero en tres niveles, revisar el vuelto, bodega y mercado con lista, ¿me alcanza?, comparar precios, presupuesto semanal, pago con celular de práctica, cajero automático, reloj con agujas que se mueven, calendario, vestir al muñeco según el clima, ropa según la ocasión, botones y cordones, lavar ropa, higiene, recetas, limpieza, aparatos, etiquetas y vencimiento, señales, cruzar la calle, bus con ruta y paradero, emergencias con teclado para marcar, mis datos, peligros, redes sociales, límites, recibos, formularios, celular, citas médicas, derechos, instrucciones de trabajo, entrevista y puntualidad. Los juegos son memoria, rompecabezas de 4, 9 y 16 piezas, colorear, laberinto, diferencias, Simón dice, atrapar sin vidas y clasificar.

**Motivación.** El progreso es por tema y solo cuenta un ejercicio terminado. Hay un sticker cada 5 ejercicios, medallas por tema, un girasol que crece con el avance y celebración de Sol al acertar. Cada perfil tiene nombre y dibujo, sin datos sensibles. El modo cuidador tiene PIN.

**Sol.** Se mantuvo el personaje. Ahora vive en una franja abajo que no tapa el contenido, da instrucciones y pistas, se puede ocultar, y la animación «point» ya existe.

**Imágenes.** Se quitaron las fotos de Unsplash. Cada imagen tiene su nombre de archivo definitivo y un dibujo temporal propio (las monedas, billetes y señales están dibujados con su color y forma). La lista para conseguirlas está en `IMAGENES_A_CONSEGUIR.md`.

**Técnico.** Es una PWA instalable que funciona sin internet. Los datos están separados de la lógica y el código duplicado se eliminó. Se usan fuentes del sistema para no depender de Google Fonts.

## Cómo se probó

Con Chrome automatizado se abrieron las 81 actividades en los tres grupos y en los tres niveles, sin errores. Se resolvieron ejercicios de cada tipo con clics y arrastres, se comprobó que el nivel sube y baja, que el progreso se guarda al recargar, que el modo cuidador cambia el nivel y las opciones, y que la aplicación abre y funciona sin internet. También se revisó en pantallas de 360 px y 390 px de ancho y en computadora.

## Lo que queda pendiente

- **Las fotos reales y los pictogramas ARASAAC** (338 imágenes). Mientras tanto se ven los dibujos temporales.
- **Probar en Safari de iPhone.** Aquí no pude abrir Safari. El código evita funciones nuevas que Safari no tenga, pero conviene probarlo en un iPhone, sobre todo la voz (en iPhone la voz empieza a funcionar después del primer toque en la pantalla).
- **La voz depende del equipo.** Si el celular no tiene voces en español instaladas, la lectura no suena. Se instalan desde los ajustes del celular (Texto a voz).
- **Más cuentos.** Hay 7 para niños, 6 para adolescentes y 6 para adultos. La actividad mezcla cuentos completos con preguntas sueltas para superar los 30 ejercicios, pero valdría la pena escribir más historias.
- **Revisión por una docente de educación especial** del lenguaje de cada grupo y de los temas sensibles (límites, cuidado del cuerpo, Línea 100).
- **Números de emergencia:** confirmar antes de publicar, porque el 911 se está implementando.
- El progreso se guarda solo en el equipo. Si se quiere ver el avance desde otro equipo haría falta un servidor, y eso ya es otro proyecto.

# Versión 3.1: más juego y menos texto

- **Sol habla menos.** Ya no habla a cada toque. Habla al empezar un ejercicio (lee la pregunta), cuando la persona acierta (solo un «¡Muy bien!» corto), cuando se pide una pista y si alguien se equivoca dos veces seguidas. Mientras habla, mueve la boca.
- **Juegos nuevos para niños:** Pongo la mesa (arrastrar plato, tenedor, cuchillo, cuchara, vaso y servilleta a su sombra en el mantel; al terminar aparece la comida) y Cepillo mis dientes (una boca grande con bichitos que se van al frotar con el dedo; en los niveles más altos primero se pone pasta y al final se enjuaga).
- **Rompecabezas que encaja:** las piezas están en una bandeja y se arrastran a su lugar en el tablero, con la imagen de guía de fondo. Hay 9 dibujos.
- **Partes del cuerpo para adolescentes y adultos:** se arrastra cada nombre (codo, rodilla, muñeca, tobillo, hombro, cadera, cuello…) a su número en el cuerpo, o se toca la parte que se pide.
- **Diseño para niños:** fondo de colores, tarjetas grandes de colores con dibujo, fila «¡A jugar!» al inicio y una estrella grande al acertar. Se quitaron las descripciones y los contadores de texto en el menú de niños.
- **Más espacio para jugar en el celular:** los botones Pista, Oír, Otra vez y Siguiente ahora están en la franja de abajo, junto a Sol, y ya no tapan el juego. En los juegos se quitó la imagen repetida de la pregunta.
