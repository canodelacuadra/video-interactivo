const video = document.getElementById('video');
const pregunta = document.getElementById('pregunta');
const feedback = document.getElementById('feedback');
const botonFinal = document.getElementById('botonFinal');

let preguntaMostrada = false; // ✅ Bandera para evitar que se repita

// Mostrar la pregunta y pausar el vídeo una sola vez
video.addEventListener('timeupdate', () => {
    // Mostrar mensaje entre los 0 y 10 segundos
    if (video.currentTime < 10) {
        mensajeInicio.classList.remove('oculto');
    } else {
        mensajeInicio.classList.add('oculto');
    }


    ///Mostrar pregunta antes de finalizar el vídeo
    if (video.currentTime >= 47 && video.currentTime < 48 && !preguntaMostrada) {
        pregunta.classList.remove('oculto');
        video.pause();
        preguntaMostrada = true; // ✅ Marcar como ya mostrada
    }
});

// Validar la respuesta
function responder(respuesta) {
    if (respuesta === 'CSS') {
        feedback.textContent = '¡Correcto!';
        feedback.style.color = 'green';

        setTimeout(() => {
            pregunta.classList.add('oculto');
            feedback.textContent = '';
            video.play(); // ✅ Reanudar el vídeo
        }, 1000);
    } else {
        feedback.textContent = 'No, inténtalo de nuevo.';
        feedback.style.color = 'red';
    }
}

// Mostrar el botón al finalizar el vídeo
video.addEventListener('ended', () => {
    botonFinal.classList.remove('oculto');
});

