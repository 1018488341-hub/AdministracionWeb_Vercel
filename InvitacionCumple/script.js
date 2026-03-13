const openBtn = document.getElementById('openBtn');
const invitationCard = document.getElementById('invitationCard');

openBtn.addEventListener('click', () => {
    // Animación para desaparecer el botón
    openBtn.style.transform = 'scale(0)';
    openBtn.style.opacity = '0';
    
    setTimeout(() => {
        // Ocultar permanentemente el botón en el DOM
        openBtn.style.display = 'none';
        
        // Disparar la animación del confeti
        fireConfetti();
        
        // Revelar la tarjeta de invitación con una transición suavizada
        invitationCard.classList.remove('hidden');
    }, 300);
});

function fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    // Colores vibrantes para la fiesta
    const customColors = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#ff6b81'];

    (function frame() {
        // Lanzar ráfagas de confeti desde el lado izquierdo de la pantalla
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: customColors
        });
        
        // Lanzar ráfagas de confeti desde el lado derecho de la pantalla
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: customColors
        });

        // Continuar ejecutando el frame hasta que acabe la duración (3 segundos)
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
    
    // Una explosión central muy grande un poco después de arrancar para mayor impacto
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: customColors,
            gravity: 0.8,
            scalar: 1.2
        });
    }, 500);
}
