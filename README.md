# Informe de la Cuarta Parte: Navegación, SASS, Drag and Drop y animaciones

Asignatura: Tecnologías Móviles y Web · Proyecto: Netflix (SPA) · Alumna: María Carrascal

Web publicada: https://mariacarrascal540.github.io/Netflix-4.0/

## 1. Familiarización con el proyecto (Fase 0)

El proyecto de partida es una Single Page Application: un único `index.html` con tres secciones (`home`, `movies` y `profile`), un archivo `app/Navigation.js` y un CSS sencillo. En la versión base, `Navigation.js` escuchaba el clic de los enlaces `<a>` y mostraba una sección con `display: block` y ocultaba las demás con `display: none`. Antes de modificar nada leí los tres archivos para entender cómo se relacionan el `href` de cada enlace con el `id` de cada sección.

## 2. Navegación con Swiper y animaciones (Fase 1)

**Swiper.** Convertí las tres secciones en diapositivas: el `<main>` pasa a ser el contenedor `swiper-container`, las secciones llevan la clase `swiper-slide` dentro de un `swiper-wrapper`, y añadí `swiper-pagination`. En `Navigation.js` creé el carrusel con `new Swiper('.swiper-container', {...})`, dirección horizontal y puntos de paginación en los que se puede hacer clic. Así se navega deslizando con el ratón o el dedo y pulsando los puntos.

**Enlaces.** Cada enlace del menú tiene los atributos `href`, `data-slide-index`, `navigation-type` y `animation-type`. Al hacer clic se llama a `preventDefault()` y se lee el `navigation-type`:

- `slide`: se hace clic en el punto de paginación de esa sección, lo que mueve el carrusel, y se lanza la animación correspondiente.
- `modal`: se abre la ventana modal.

**Animaciones con AnimeJS.** La función `animarSeccion` recibe el `animation-type` del enlace y anima la sección de destino con `anime({ targets, ... })`:

| animation-type | Efecto |
| --- | --- |
| `fade` | La opacidad pasa de 0.2 a 1 |
| `slide-up` | La sección sube 30 px mientras aparece |
| `scale` | La sección crece de 0.95 a 1 |
| `modal-pop` | La ventana modal aparece creciendo de 0.85 a 1 |

La ventana modal se abre quitando la clase `closed` y animando su contenido; al cerrarla se anima la salida y, en la función `complete`, se vuelve a añadir la clase `closed`.

## 3. Maquetación con SASS (Fase 2)

Dividí los estilos en archivos parciales dentro de la carpeta `sass/`: `_navigation.scss`, `_modal.scss`, `_dragdrop.scss` e `_icon.scss`, que se unen en `main.scss` con `@import`. Se compilan a `styles/main.css`, que es el único CSS que enlaza el HTML.

Usé estas características de SASS:

- **Variables:** `$nav-bg`, `$nav-color`, `$accent-color` y `$base-padding`, para cambiar colores en un solo sitio.
- **Anidamiento:** por ejemplo, los enlaces dentro de `nav`, y `&:hover` y `&.closed` con la referencia al padre.
- **Mixin:** `@mixin movil` encapsula la media query de pantallas de hasta 600 px y se reutiliza con `@include movil`.
- **Diseño adaptable:** en móvil el menú se ajusta con `flex-wrap` y el tablero de favoritos pasa de dos columnas a una con `flex-direction: column`. El HTML incluye la etiqueta `viewport`.

## 4. Drag and Drop con Interact.js (Fase 3)

Debajo del carrusel hay un tablero con dos zonas: **Favorites** y **Watch Later**. Las películas son elementos con la clase `draggable`.

- Con `interact('.draggable').draggable(...)` programé los eventos `start`, `move` y `end`. En `move` sumo `ev.delta` a la posición acumulada de cada elemento y aplico `transform: translate(...)`. Esa posición se guarda en propiedades del propio elemento (`posX`, `posY`), de modo que cada película conserva la suya.
- Con `interact('.fav-zone').dropzone(...)` programé `enter` y `leave`, que marcan la zona con la clase `drag-over`, y `drop`, que mueve la película a la zona de destino con `appendChild`.
- Si se suelta fuera de una zona, la película vuelve a su sitio con una transición CSS (`transition: transform`).

## 5. Animación adicional (Fase 4)

El icono SVG del menú reacciona al pasar el ratón. En `_icon.scss`, el triángulo de reproducción aumenta de tamaño (`transform: scale(1.4)`) y el marco y el triángulo cambian al color de acento (`stroke` y `fill`). Es una animación hecha solo con CSS, mediante `transition`.

## 6. Dificultades encontradas

- **CSS enlazado incorrecto.** El HTML cargaba un CSS escrito a mano y no el compilado desde SASS, así que los estilos del tablero de favoritos no se veían. Lo solucioné enlazando `main.css`.
- **Mayúsculas en el nombre de un archivo.** El script se llamaba `Dragdrop.js` pero el HTML pedía `DragDrop.js`. En mi ordenador funcionaba, pero en un servidor como GitHub Pages las mayúsculas importan. Hice que coincidieran.
- **Enlaces y Swiper.** Los enlaces del menú tenían que mover el carrusel. Con lo visto en clase, la solución fue reutilizar los puntos de paginación, que ya son clicables.
- **Posiciones al arrastrar.** Con varios elementos, una única posición compartida produce movimientos extraños. Lo resolví guardando la posición dentro de cada elemento.
- **Swiper no respondía al ratón y se movía al arrastrar las películas.** El carrusel solo detecta el gesto sobre el contenedor de las diapositivas, que tenía la altura de su contenido, así que arrastrar en la zona vacía no hacía nada. Lo resolví dándole al contenedor una altura fija (`height: 80vh`). Además, si el tablero de favoritas estaba dentro del carrusel, al arrastrar una película también se deslizaba la diapositiva; lo resolví sacando el tablero del carrusel, debajo de él.
- **La película no volvía a su sitio al soltarla fuera.** AnimeJS no leía la posición que guarda Interact.js, así que no animaba el regreso. Lo resolví con una transición CSS sobre `transform`.

## 7. Posibles mejoras

- Guardar en `localStorage` en qué lista está cada película para que no se pierda al recargar.
- Cerrar el modal con la tecla Escape o haciendo clic fuera de la ventana.
- Lanzar también las animaciones cuando se cambia de sección deslizando.
- Mejorar la accesibilidad, para que se pueda arrastrar y navegar solo con el teclado.
- Conectar el tablero de favoritos con las películas de la API de TMDb de las partes anteriores.
