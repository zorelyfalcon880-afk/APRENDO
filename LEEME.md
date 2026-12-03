# APRENDO · Guía de uso y mantenimiento

APRENDO es una página web educativa para niños, adolescentes y adultos con discapacidad intelectual. Funciona en celular, tablet y computadora, y también sin internet cuando se instala como aplicación.

## 1. Cómo abrir la página

**Para probarla en la computadora:** abre la carpeta `APRENDO` y haz doble clic en `index.html`. Se abre en el navegador y todo funciona, menos la instalación como aplicación (eso necesita un servidor).

**Para usarla en el celular y sin internet** hay que publicarla en un servidor con `https`. La forma más sencilla y gratuita:

1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `APRENDO` completa a la página.
3. Netlify te da un enlace. Ábrelo en el celular con Chrome (Android) o Safari (iPhone).
4. En Chrome toca el menú ⋮ y elige «Instalar aplicación». En Safari toca Compartir y luego «Agregar a pantalla de inicio».
5. Abre APRENDO una vez con internet. Desde ahí ya funciona sin conexión.

También sirve GitHub Pages o cualquier hosting con https.

**Para probarla en la computadora como servidor** (si tienes Python): abre una terminal dentro de la carpeta y escribe `python -m http.server 8000`. Luego entra a http://localhost:8000

## 2. Cómo está organizada

```
APRENDO/
├── index.html              Estructura de la página
├── css/style.css           Diseño, tamaños de letra, alto contraste
├── js/util.js              Voz, sonidos, guardado, arrastrar y soltar
├── js/imagenes.js          Lista de TODAS las imágenes y sus dibujos temporales
├── js/motor.js             Motor de ejercicios: niveles, pistas, progreso
├── js/tipos/               Cómo funciona cada tipo de ejercicio (la lógica)
├── js/datos/               Bancos de ejercicios (el contenido)
├── js/catalogo.js          Menú: secciones, temas y actividades por edad
├── js/app.js               Pantallas, Sol, ajustes, logros y modo cuidador
├── sw.js                   Permite usarla sin internet
├── manifest.webmanifest    Permite instalarla en el celular
├── iconos/                 Íconos de la aplicación
└── imagenes/               Aquí van tus fotos y pictogramas
```

El contenido (preguntas, historias, precios) está en `js/datos/` y la lógica en `js/tipos/`. Para agregar ejercicios solo se toca `js/datos/`.

## 3. Cómo agregar ejercicios nuevos

Cada archivo de `js/datos/` tiene bancos. Un banco es una lista de ejercicios. Abre el archivo con el Bloc de notas o con Visual Studio Code y agrega líneas dentro del banco que quieras.

**Pregunta con opciones** (la primera opción es siempre la correcta; APRENDO las mezcla sola):

```js
E("¿Qué usas para barrer?", ["La escoba", "escoba"], [["La toalla", "toalla"], ["El peine", "peine"]]),
```

Cada opción es `["texto", "nombre_de_imagen"]`. Puedes agregar al final `{ pista: "...", nv: 1 }` para poner una pista y el nivel (1 fácil, 2 medio, 3 difícil). Si no pones `nv`, el ejercicio aparece en los tres niveles.

**Ordenar pasos** (escribe los pasos en el orden correcto):

```js
O("Ordena: me lavo la cara.", [["Me mojo la cara", "mojar_manos"], ["Uso jabón", "jabon"], ["Me seco", "secar"]]),
```

**Clasificar en cajas:**

```js
{ tipo: "clasificar", q: "¿Fruta o ropa?",
  cajas: [{ id: "f", t: "Frutas", img: "manzana" }, { id: "r", t: "Ropa", img: "polera" }],
  items: [{ t: "Plátano", img: "platano", b: "f" }, { t: "Chompa", img: "chompa", b: "r" }] },
```

**Una palabra nueva** para letras, sílabas, sopa de letras y escribir: en `js/datos/lectura.js` agrega una línea en `VOCAB`:

```js
["LIMÓN", "LI-MÓN", "limon", "nta"],
```

(`n` niños, `t` adolescentes, `a` adultos).

**Un cuento nuevo:** en `js/datos/lectura.js`, dentro de `A.CUENTOS`, copia uno de los cuentos existentes y cambia el título, las páginas y las preguntas. En cada pregunta, la primera respuesta es la correcta.

**Una actividad nueva en el menú:** crea el banco en `js/datos/` (`A.BANCOS.mi_banco = () => [ ... ];`) y agrega una línea en `js/catalogo.js`, en la lista `ACT`.

Si usas una imagen que no existe en `js/imagenes.js`, agrégala ahí con su nombre de archivo y una descripción. Si creas un archivo `.js` nuevo, agrégalo también en `index.html` y en la lista de `sw.js`.

**Importante:** cada vez que cambies algo y lo publiques, abre `sw.js` y sube el número de `VERSION` (por ejemplo de `aprendo-v3.0.0` a `aprendo-v3.0.1`). Así los celulares descargan la versión nueva.

## 4. Cómo agregar las fotos reales

La lista completa está en `IMAGENES_A_CONSEGUIR.md` (338 imágenes, con nombre de archivo y qué debe mostrar cada una). Guarda cada foto con el nombre exacto en su carpeta, por ejemplo `imagenes/dinero/billete_20.jpg`. APRENDO la detecta sola y deja de mostrar el dibujo temporal. Anota el origen de cada foto en `imagenes/CREDITOS.txt`.

## 5. Números de emergencia

Están en `js/datos/comunidad.js`, al inicio (`A.EMERGENCIAS`). Los revisé en diciembre de 2026 con gob.pe y medios nacionales: 105 Policía, 106 SAMU, 116 Bomberos, Línea 100 y 115 Defensa Civil. El Estado está implementando la central única 911, empezando por Lima y Callao. Antes de publicar, vuelve a revisar https://www.gob.pe/547 y cambia los números si hace falta.

## 6. Modo cuidador o docente

Se entra desde **Ajustes → Modo cuidador o docente**. La primera vez pide crear un PIN de 4 números. Desde ahí se puede ver qué practicó la persona y cuándo, fijar el nivel, elegir 2 o 3 opciones, activar o quitar la voz, guardar la dirección y el teléfono para la actividad «Mi dirección y mi teléfono», borrar perfiles, reiniciar el progreso e imprimir un informe.

Todo se guarda solo en ese equipo (en el navegador). Si se borran los datos del navegador, se pierde el avance.
