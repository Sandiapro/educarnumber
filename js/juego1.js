class JuegoSumas {
    constructor() {
        this.num1 = 0;
        this.num2 = 0;
        this.resultadoCorrecto = 0;
        this.cuentaActual = 0;
        this.puntos = 0;
        this.voz = window.speechSynthesis;

        this.iniciarNivel();
    }

    iniciarNivel() {
        this.cuentaActual = 0;
        document.getElementById("contador-cesta").innerText = this.cuentaActual;
        
        // Generar suma aleatoria (hasta 5 para niños pequeños)
        this.num1 = Math.floor(Math.random() * 4) + 1;
        this.num2 = Math.floor(Math.random() * 3) + 1;
        this.resultadoCorrecto = this.num1 + this.num2;

        document.getElementById("pregunta").innerText = `¿Cuánto es ${this.num1} + ${this.num2}?`;
        this.hablar(`Applejack necesita ${this.resultadoCorrecto} manzanas. ¡Ayúdala tocando el árbol!`);
        
        this.crearManzanasEnArbol();
    }

    crearManzanasEnArbol() {
        const contenedor = document.querySelector(".arbol-sumas");
        contenedor.innerHTML = "";
        for (let i = 0; i < 10; i++) {
            const m = document.createElement("div");
            m.className = "manzana-sumas";
            m.innerText = "🍎";
            m.style.left = (200 + Math.random() * 400) + "px";
            m.style.top = (150 + Math.random() * 200) + "px";
            m.onclick = () => this.recolectar(m);
            contenedor.appendChild(m);
        }
    }

    recolectar(elemento) {
        this.cuentaActual++;
        document.getElementById("contador-cesta").innerText = this.cuentaActual;

        // Animación de caída a la cesta
        elemento.style.top = (window.innerHeight - 150) + "px";
        elemento.style.left = "18%";
        elemento.style.opacity = "0";

        this.hablar(this.cuentaActual);

        if (this.cuentaActual === this.resultadoCorrecto) {
            this.victoria();
        } else if (this.cuentaActual > this.resultadoCorrecto) {
            this.error();
        }
    }

    victoria() {
        this.puntos++;
        document.getElementById("puntos").innerText = this.puntos;
        this.hablar("¡Increíble! ¡Eres la mejor ayudante de Ponyville!");
        
        // Efecto visual: Rainbow Dash celebra
        document.querySelector(".rainbow").style.transform = "translateY(-50px) rotate(360deg)";
        
        setTimeout(() => {
            document.querySelector(".rainbow").style.transform = "none";
            this.iniciarNivel();
        }, 2000);
    }

    error() {
        this.hablar("¡Oh no! Pusimos demasiadas manzanas. ¡Intentemos otra vez!");
        setTimeout(() => this.iniciarNivel(), 1500);
    }

    hablar(t) {
        this.voz.cancel();
        const m = new SpeechSynthesisUtterance(t);
        m.lang = 'es-ES';
        m.pitch = 1.5; // Voz tipo Pony
        this.voz.speak(m);
    }
}

const juegoSuma = new JuegoSumas();