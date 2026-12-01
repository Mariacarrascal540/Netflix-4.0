/**
 * Navigation.js
 * Este archivo gestiona la navegación entre las secciones de la aplicación
 * y la apertura/cierre de ventanas modales con animaciones.
 */

document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a');
    const modal = document.getElementById('info-modal');
    const closeModalBtn = document.getElementById('close-modal');

    // 1. Inicializar Swiper (con puntos de paginación en los que se puede hacer clic)
    var mySwiper = new Swiper('.swiper-container', {
        direction: 'horizontal',
        loop: false,
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        }
    });

    // 2. Animación al cambiar de sección según animation-type (AnimeJS)
    function animarSeccion(targetId, animType) {
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        if (animType === 'slide-up') {
            anime({
                targets: [targetSection],
                translateY: [30, 0],
                opacity: [0.2, 1],
                duration: 450,
                easing: 'easeOutQuad'
            });
        } else if (animType === 'scale') {
            anime({
                targets: [targetSection],
                scale: [0.95, 1],
                opacity: [0.3, 1],
                duration: 400,
                easing: 'easeInOutSine'
            });
        } else {
            anime({
                targets: [targetSection],
                opacity: [0.2, 1],
                duration: 350,
                easing: 'easeInOutSine'
            });
        }
    }

    // 3. Abrir ventana modal con animación
    function abrirModal() {
        modal.classList.remove('closed');
        anime({
            targets: [modal.querySelector('.modal_content')],
            scale: [0.85, 1],
            opacity: [0, 1],
            duration: 350,
            easing: 'easeOutQuad'
        });
    }

    // 4. Cerrar ventana modal con animación
    function cerrarModal() {
        anime({
            targets: [modal.querySelector('.modal_content')],
            scale: [1, 0.85],
            opacity: [1, 0],
            duration: 250,
            easing: 'easeInQuad',
            complete: () => {
                modal.classList.add('closed');
            }
        });
    }

    // 5. Eventos de clic en los enlaces <a>
    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            const targetId = link.getAttribute('href').substring(1);
            const navType = link.getAttribute('navigation-type');
            const animType = link.getAttribute('animation-type');

            if (navType === 'modal') {
                abrirModal();
            } else if (navType === 'slide') {
                // Hacer clic en un enlace = hacer clic en el punto de paginación de esa sección
                const puntos = document.querySelectorAll('.swiper-pagination-bullet');
                puntos[link.getAttribute('data-slide-index')].click();
                animarSeccion(targetId, animType);
            }
        });
    });

    // 6. Evento del botón cerrar modal
    closeModalBtn.addEventListener('click', cerrarModal);
});
