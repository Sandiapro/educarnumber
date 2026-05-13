class ActividadMaestra {
    constructor() {
        this.progreso = 1;
        this.numerosOrdenados = [];
        this.voz = window.speechSynthesis;
        // Quitamos la búsqueda del botón de aquí para evitar errores de carga
    }

    tocar(num, elemento) {
        // Validación de seguridad
        if (!elemento) return;

        if (num === this.progreso) {
            this.acierto(num, elemento);
        } else {
            this.notificarError(num);
        }
    }

    acierto(num, el) {
        // 1. VOZ (Convertimos a String explícitamente)
        this.hablar(String(num));

        this.numerosOrdenados.push(num);
        const display = document.getElementById("orden");
        if (display) display.innerText = `Números: ${this.numerosOrdenados.join(" - ")}`;

        // 2. MOVIMIENTO
        const rect = el.getBoundingClientRect();
        
        // Estilos inmediatos para permitir el movimiento libre
        el.style.position = 'fixed';
        el.style.left = `${rect.left}px`;
        el.style.top = `${rect.top}px`;
        el.classList.add('en-suelo');
        
        document.body.appendChild(el);

        // Centrado dinámico
        const spacing = 85;
        const totalWidth = 10 * spacing;
        const startX = (window.innerWidth - totalWidth) / 2;
        
        const targetX = startX + (num - 1) * spacing;
        const targetY = window.innerHeight - 100;

        // Forzamos un pequeño delay para que el navegador procese el cambio de DOM
        requestAnimationFrame(() => {
            setTimeout(() => {
                el.style.left = `${targetX}px`;
                el.style.top = `${targetY}px`;
            }, 50);
        });

        this.progreso++;
        if (this.progreso > 10) this.activarFaseJuego();
    }

    hablar(texto, animado = true) {
        this.voz.cancel(); // Detener cualquier audio previo
        const frase = new SpeechSynthesisUtterance(texto);
        frase.lang = 'es-ES';
        frase.pitch = animado ? 1.4 : 1.0;
        frase.rate = 0.95;
        this.voz.speak(frase);
    }

    notificarError(numVisto) {
        this.hablar(`¡Casi! Ese es el número ${numVisto}. Intenta buscar el ${this.progreso}`);
    }

    activarFaseJuego() {
        const mensajeFinal = "¡Felicidades! Lo hiciste de maravilla. Ahora estamos listos para jugar. Toca el botón amarillo.";
        
        setTimeout(() => {
            this.hablar(mensajeFinal);
            // Buscamos el botón justo aquí
            const btn = document.getElementById("btnSiguiente");
            if (btn) {
                btn.style.display = "inline-block";
                btn.classList.add("entrada-suave");
            }
        }, 1500);
    }
}

// INSTANCIACIÓN SEGURA
let actividad;
window.addEventListener('DOMContentLoaded', () => {
    actividad = new ActividadMaestra();
});

// Función global para el onclick del HTML
function tocar(n, e) {
    if (actividad) actividad.tocar(n, e);
}

function irAlJuego() {
    document.body.style.transition = "opacity 0.5s";
    document.body.style.opacity = "0";
    setTimeout(() => window.location.href = "juego.html", 500);
}