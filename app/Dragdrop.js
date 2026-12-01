/**
 * Dragdrop.js
 * Gestiona arrastrar y soltar películas favoritas con Interact.js.
 * Cada elemento guarda su propia posición acumulada en propiedades dinámicas (posX, posY).
 */

document.addEventListener('DOMContentLoaded', () => {

    // Elementos arrastrables
    interact('.draggable').draggable({
        listeners: {
            start(ev) {
                ev.target.classList.add('is-dragging');
                ev.target.dropped = false;
            },
            move(ev) {
                // Posición acumulada: la anterior + lo que se ha movido el puntero (delta)
                ev.target.posX = (ev.target.posX || 0) + ev.delta.x;
                ev.target.posY = (ev.target.posY || 0) + ev.delta.y;
                ev.target.style.transform = `translate(${ev.target.posX}px, ${ev.target.posY}px)`;
            },
            end(ev) {
                ev.target.classList.remove('is-dragging');

                // Si no cayó dentro de una zona, vuelve a su sitio con una animación
                if (!ev.target.dropped) {
                    ev.target.posX = 0;
                    ev.target.posY = 0;
                    anime({
                        targets: [ev.target],
                        translateX: 0,
                        translateY: 0,
                        duration: 200,
                        easing: 'easeOutQuad'
                    });
                }
            }
        }
    });

    // Zonas donde se puede soltar
    interact('.fav-zone').dropzone({
        listeners: {
            enter(ev) {
                ev.target.classList.add('drag-over');
            },
            leave(ev) {
                ev.target.classList.remove('drag-over');
            },
            drop(ev) {
                ev.target.classList.remove('drag-over');
                ev.target.appendChild(ev.relatedTarget);   // lo pasa a la nueva zona
                ev.relatedTarget.dropped = true;
                ev.relatedTarget.posX = 0;
                ev.relatedTarget.posY = 0;
                ev.relatedTarget.style.transform = 'translate(0px, 0px)';
            }
        }
    });
});
