# Informe cuarta parte: Netflix

Asignatura: Tecnologías Móviles y Web
Alumna: María Carrascal
Web publicada: https://mariacarrascal540.github.io/Netflix-4.0/

## Cómo he hecho cada fase

### Fase 0: conocer el proyecto

Antes de tocar nada leí los tres archivos que había: `index.html`, `app/Navigation.js` y el CSS. El proyecto es una sola página con tres secciones (home, movies y profile). Cada enlace del menú apunta con su `href` al `id` de una sección, y al hacer clic se muestra esa sección y se esconden las otras.

### Fase 1: navegación con Swiper y animaciones

Para el carrusel puse el `main` como contenedor de Swiper, las tres secciones como diapositivas y los puntos de abajo para cambiar de una a otra. En `Navigation.js` lo creé con `new Swiper(...)`. Se puede mover arrastrando con el ratón o pulsando los puntos.

Los enlaces del menú tienen dos atributos más, `navigation-type` y `animation-type`. Cuando haces clic en un enlace:

- si es de tipo `slide`, hago clic en el punto de esa sección para que se mueva el carrusel y lanzo una animación;
- si es de tipo `modal`, abro la ventana modal.

Las animaciones las hice con AnimeJS: una sección aparece poco a poco (fade), otra sube un poco al aparecer (slide-up) y otra crece un poco (scale). La ventana modal aparece creciendo y al cerrarla se encoge antes de esconderse.

### Fase 2: maquetación con SASS

Separé los estilos en varios archivos de la carpeta `sass`: navegación, modal, arrastrar y soltar, e icono. Los uní en `main.scss` con `@import` y los compilé a `styles/main.css`, que es el que carga el HTML. Usé variables para los colores, anidamiento (por ejemplo para los enlaces del menú y el `:hover`) y un mixin llamado `movil` para la media query de pantallas pequeñas. En el móvil el menú pasa a varias líneas y las dos zonas de favoritos se ponen una debajo de la otra.

### Fase 3: arrastrar y soltar con Interact.js

Debajo del carrusel hay dos zonas, Favorites y Watch Later, y las películas se pueden arrastrar de una a otra. Con `draggable` muevo cada película con `transform: translate`, sumando lo que se mueve el ratón. Con `dropzone` marco la zona cuando una película pasa por encima y, al soltarla, la meto en esa zona con `appendChild`. Si la suelto fuera de una zona, vuelve a su sitio con una transición de CSS.

### Fase 4: animación extra

El icono de película del menú se hace más grande y cambia de color cuando pasas el ratón por encima. Está hecho solo con CSS, con `transition`.

## Dificultades

- Al principio el HTML cargaba un CSS escrito a mano y no el de SASS, y por eso no se veían los estilos de los favoritos. Lo arreglé enlazando `main.css`.
- Un archivo se llamaba `Dragdrop.js` y en el HTML estaba escrito `DragDrop.js`. En mi ordenador funcionaba, pero en GitHub Pages no, porque distingue mayúsculas. Hice que se llamaran igual.
- El carrusel no se movía al arrastrar con el ratón porque su contenedor era demasiado bajo. Le puse una altura fija.
- Al arrastrar una película dentro del carrusel, también se movía la diapositiva. Lo arreglé sacando el tablero de favoritos fuera del carrusel.
- Cuando soltaba una película fuera de una zona no volvía a su sitio con AnimeJS, así que usé una transición de CSS.

## Cosas que se podrían mejorar

- Guardar en `localStorage` en qué lista está cada película para que no se pierda al recargar.
- Cerrar la ventana modal con la tecla Escape o haciendo clic fuera.
- Poder arrastrar y navegar solo con el teclado.
- Conectar los favoritos con las películas de la API de las partes anteriores.
