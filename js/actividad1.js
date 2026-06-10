class ActividadMaestra {

    constructor() {

        this.progreso = 1;

        this.numerosOrdenados = [];

        this.voz = window.speechSynthesis;

        /* NUEVO */

        this.devolviendo = false;

        this.regreso = 1;
    }

    tocar(num, elemento) {

        /* Validación */

        if (!elemento) return;

        /* =====================================
                PRIMERA ETAPA
        ===================================== */

        if (!this.devolviendo) {

            if (num === this.progreso) {

                this.acierto(num, elemento);

            } else {

                this.notificarError(num);
            }
        }

        /* =====================================
                DEVOLVER MANZANAS
        ===================================== */

        else {

            if (num === this.regreso) {

                this.devolverManzana(
                    num,
                    elemento
                );

            } else {

                this.hablar(
                    `Debes devolver la manzana ${this.regreso}`
                );
            }
        }
    }

    /* =========================================
                ACIERTO
    ========================================= */

    acierto(num, el) {

        /* voz */

        this.hablar(String(num));

        /* guardar */

        this.numerosOrdenados.push(num);

        const display =
        document.getElementById("orden");

        if (display){

            display.innerText =
            `Números: ${this.numerosOrdenados.join(" - ")}`;
        }

        /* guardar posición original */

        if(!el.dataset.originalClass){

            el.dataset.originalClass =
            [...el.classList]
            .find(c => c.startsWith("m"));
        }

        /* movimiento */

        const rect =
        el.getBoundingClientRect();

        el.style.position = 'fixed';

        el.style.left =
        `${rect.left}px`;

        el.style.top =
        `${rect.top}px`;

        el.classList.add(
        'en-suelo'
        );

        document.body.appendChild(el);

        /* centrar abajo */

        const spacing = 85;

        const totalWidth =
        10 * spacing;

        const startX =
        (window.innerWidth - totalWidth) / 2;

        const targetX =
        startX + (num - 1) * spacing;

        const targetY =
        window.innerHeight - 100;

        requestAnimationFrame(() => {

            setTimeout(() => {

                el.style.left =
                `${targetX}px`;

                el.style.top =
                `${targetY}px`;

            }, 50);
        });

        this.progreso++;

        /* terminar primera fase */

        if (this.progreso > 10){

            this.activarFaseDevolver();
        }
    }

    /* =========================================
            DEVOLVER MANZANA
    ========================================= */

    devolverManzana(num, el){

        this.hablar(
        `Muy bien, devolviste la manzana ${num}`
        );

        /* restaurar */

        el.classList.remove(
        'en-suelo'
        );

        el.style.position =
        "absolute";

        el.style.left = "";
        el.style.top = "";

        /* restaurar clase */

        if(el.dataset.originalClass){

            el.classList.add(
            el.dataset.originalClass
            );
        }

        /* mover al árbol */

        const arbol =
        document.querySelector(".arbol");

        if(arbol){

            arbol.appendChild(el);
        }

        this.regreso++;

        const display =
        document.getElementById("orden");

        /* terminó */

        if(this.regreso > 10){

            if(display){

                display.innerText =
                "🎉 ¡Completaste el juego!";
            }

            this.hablar(
            "Excelente trabajo. Ordenaste y devolviste todas las manzanas"
            );

            setTimeout(() => {

                this.activarFaseJuego();

            }, 2000);
        }

        else{

            if(display){

                display.innerText =
                `Devuelve la manzana ${this.regreso}`;
            }
        }
    }

    /* =========================================
                HABLAR
    ========================================= */

    hablar(texto, animado = true) {

        this.voz.cancel();

        const frase =
        new SpeechSynthesisUtterance(texto);

        frase.lang = 'es-ES';

        frase.pitch =
        animado ? 1.4 : 1.0;

        frase.rate = 0.95;

        this.voz.speak(frase);

        /* =====================================
                BURBUJA APPLEJACK
        ===================================== */

        const dialogo =
        document.getElementById(
        "dialogo"
        );

        if(dialogo){

            dialogo.innerText = texto;

            dialogo.style.opacity =
            "1";

            clearTimeout(
            this.dialogoTimeout
            );

            this.dialogoTimeout =
            setTimeout(() => {

                dialogo.style.opacity =
                "0";

            }, 4000);
        }
    }

    /* =========================================
                ERROR
    ========================================= */

    notificarError(numVisto) {

        this.hablar(
        `¡Casi! Ese es el número ${numVisto}. Busca el ${this.progreso}`
        );
    }

    /* =========================================
            ACTIVAR DEVOLVER
    ========================================= */

    activarFaseDevolver(){

        this.devolviendo = true;

        const display =
        document.getElementById("orden");

        if(display){

            display.innerText =
            "🍎 Devuelve la manzana 1";
        }

        this.hablar(
        "Muy bien. Ahora devuelve todas las manzanas al árbol en orden"
        );
    }

    /* =========================================
            ACTIVAR JUEGO
    ========================================= */

    activarFaseJuego() {

        const mensajeFinal =
        "¡Felicidades! Lo hiciste genial. Ahora toca el botón amarillo para continuar.";

        setTimeout(() => {

            localStorage.setItem("pony-complete-3", "true");

            this.hablar(
            mensajeFinal
            );

            const btn =
            document.getElementById(
            "btnSiguiente"
            );

            if (btn) {

                btn.style.display =
                "inline-block";

                btn.classList.add(
                "entrada-suave"
                );
            }

        }, 1500);
    }
}

/* =========================================
            INSTANCIAR
========================================= */

let actividad;

window.addEventListener(
'DOMContentLoaded',

() => {

    actividad =
    new ActividadMaestra();
});

/* =========================================
            FUNCIÓN GLOBAL
========================================= */

function tocar(n, e) {

    if (actividad){

        actividad.tocar(n, e);
    }
}

/* =========================================
            IR AL JUEGO
========================================= */

function irAlJuego() {

    document.body.style.transition =
    "opacity 0.5s";

    document.body.style.opacity =
    "0";

    setTimeout(() => {

        window.location.href =
        "juego.html";

    }, 500);
}