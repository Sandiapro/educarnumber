/* ========================================
            VARIABLES
======================================== */

const vagones =
document.querySelectorAll(".vagon");

const numeros =
document.querySelectorAll(".numero");

const puntosTexto =
document.getElementById("puntos");

const mensaje =
document.getElementById("mensaje");

const btnNuevo =
document.getElementById("btnNuevo");

const tren =
document.getElementById("tren");

const btnSiguiente =
document.getElementById("btnSiguiente");

// Sonidos del tren
const sonidoSilbato = document.getElementById('sonidoSilbato');
const sonidoVapor = document.getElementById('sonidoVapor');
const sonidoCampana = document.getElementById('sonidoCampana');
const chimeneaEl = document.querySelector('.locomotora .chimenea');

let puntos = 0;

let arrastrado = null;

let avance = 0;

let modoOrden = "menor";

let nivelesCompletados = 0;

const TOTAL_NIVELES = 5;


/* ========================================
            VOZ
======================================== */

function hablar(texto){

    speechSynthesis.cancel();

    const voz =
    new SpeechSynthesisUtterance(texto);

    voz.lang = "es-ES";

    voz.rate = 0.95;

    voz.pitch = 1;

    speechSynthesis.speak(voz);
}


function generarNivel(){

    let lista = [];

    while(lista.length < 3){

        let numero =
        Math.floor(
            Math.random() * 9000
        ) + 1000;

        if(!lista.includes(numero)){

            lista.push(numero);
        }
    }

    lista.sort(
        ()=>Math.random()-0.5
    );

    numeros.forEach((numero,i)=>{

        numero.textContent =
        lista[i];
    });

    if(
        nivelesCompletados % 2 === 0
    ){

        modoOrden = "menor";

        mensaje.textContent =
        "📈 Ordena de menor a mayor";

        hablar(
        "Ordena los números de menor a mayor"
        );

    }else{

        modoOrden = "mayor";

        mensaje.textContent =
        "📉 Ordena de mayor a menor";

        hablar(
        "Ordena los números de mayor a menor"
        );
    }
}



/* ========================================
        LEER NÚMEROS
======================================== */

numeros.forEach(numero=>{

    numero.addEventListener(
        "click",
        ()=>{

            hablar(
                numero.textContent
            );
        }
    );

});


/* ========================================
        REVISAR AUTOMÁTICAMENTE
======================================== */

function revisarOrden(){

    const valores =
    [...numeros].map(
        n=>parseInt(
            n.textContent
        )
    );

    let ordenados;

    if(modoOrden === "menor"){

        ordenados =
        [...valores].sort(
            (a,b)=>a-b
        );

    }else{

        ordenados =
        [...valores].sort(
            (a,b)=>b-a
        );
    }

    const correcto =
    JSON.stringify(valores)
    ===
    JSON.stringify(ordenados);

    if(correcto){

        puntos += 10;

        puntosTexto.textContent =
        puntos;

        nivelesCompletados++;

        avance += 140;

        tren.style.transform =
        `translateX(${avance}px)`;

        // reproducir sonido de vapor al avanzar
        if(sonidoVapor){
            sonidoVapor.currentTime = 0;
            sonidoVapor.play().catch(()=>{});
        }

        // activar humo momentáneamente
        if(chimeneaEl){
            chimeneaEl.classList.add('active');
            setTimeout(()=> chimeneaEl.classList.remove('active'), 1800);
        }

        if(
            nivelesCompletados >=
            TOTAL_NIVELES
        ){

            localStorage.setItem("pony-complete-2", "true");

            mensaje.innerHTML =
            "🏆 FELICIDADES\n\n" +
            "Terminaste con éxito el Tren Matemático.\n" +
            "Ahora puedes ingresar al siguiente juego. 🚀";

            hablar(
            "Felicidades. Terminaste con éxito el tren matemático. Ahora puedes ingresar al siguiente juego."
            );

            lanzarConfeti();

            vagones.forEach(vagon=>{

                vagon.setAttribute(
                "draggable",
                "false"
                );

            });

            btnNuevo.disabled = true;

            if(btnSiguiente){

                btnSiguiente.style.display =
                "inline-block";

                btnSiguiente.textContent =
                "🚀 Siguiente Juego";
            }

                // reproducir campana de celebración
                if(sonidoCampana){
                    sonidoCampana.currentTime = 0;
                    sonidoCampana.play().catch(()=>{});
                }

            return;
        }

        mensaje.textContent =
        "🌟 ¡Muy bien!";

        hablar(
        "Muy bien. Siguiente nivel."
        );

        setTimeout(
            ()=>{

                generarNivel();

            },
            1500
        );
    }
}


/* ========================================
        DRAG AND DROP
======================================== */

vagones.forEach(vagon=>{

    vagon.addEventListener(
        "dragstart",
        ()=>{

            arrastrado =
            vagon;

            vagon.style.opacity =
            "0.5";
        }
    );

    vagon.addEventListener(
        "dragend",
        ()=>{

            vagon.style.opacity =
            "1";
        }
    );

    vagon.addEventListener(
        "dragover",
        e=>{

            e.preventDefault();
        }
    );

    vagon.addEventListener(
        "drop",
        ()=>{

            if(
                arrastrado &&
                arrastrado !== vagon
            ){

                let numero1 =
                arrastrado.querySelector(
                    ".numero"
                ).textContent;

                let numero2 =
                vagon.querySelector(
                    ".numero"
                ).textContent;

                arrastrado.querySelector(
                    ".numero"
                ).textContent =
                numero2;

                vagon.querySelector(
                    ".numero"
                ).textContent =
                numero1;

                revisarOrden();
            }
        }
    );

});


/* ========================================
        NUEVO NIVEL
======================================== */

btnNuevo.addEventListener(
"click",
()=>{

    generarNivel();
    // reproducir silbato al generar nuevo nivel
    if(sonidoSilbato){
        sonidoSilbato.currentTime = 0;
        sonidoSilbato.play().catch(()=>{});
    }
});


/* ========================================
        SIGUIENTE JUEGO
======================================== */

if(btnSiguiente){

    btnSiguiente.addEventListener(
    "click",
    ()=>{

        hablar(
        "Cargando siguiente juego"
        );

        window.location.href =
        "juego2.html";
    });

}


/* ========================================
            INICIO
======================================== */

function lanzarConfeti(){

    const contenedor =
    document.getElementById(
        "confeti"
    );

    if(!contenedor) return;

    contenedor.innerHTML = "";

    const colores = [
        "#ff595e",
        "#ffca3a",
        "#8ac926",
        "#1982c4",
        "#6a4c93"
    ];

    for(let i = 0; i < 60; i++){

        const pieza =
        document.createElement("span");

        const tamano =
        Math.floor(Math.random() * 10) + 6;

        pieza.style.position =
        "absolute";
        pieza.style.width =
        `${tamano}px`;
        pieza.style.height =
        `${Math.max(2, tamano * 0.35)}px`;
        pieza.style.backgroundColor =
        colores[
            Math.floor(Math.random() * colores.length)
        ];
        pieza.style.left =
        `${Math.random() * 100}%`;
        pieza.style.top = "-10px";
        pieza.style.opacity = "0.95";
        pieza.style.borderRadius = "2px";
        pieza.style.transform =
        `rotate(${Math.random() * 360}deg)`;
        pieza.style.pointerEvents = "none";
        pieza.style.zIndex = "9999";
        pieza.style.filter = "drop-shadow(0 0 2px rgba(0,0,0,0.15))";
        pieza.style.transition =
        "transform 3s ease, top 3s ease, opacity 2.5s ease";

        contenedor.appendChild(pieza);

        requestAnimationFrame(() => {

            pieza.style.top =
            `${100 + Math.random() * 20}%`;
            pieza.style.transform =
            `rotate(${Math.random() * 720}deg)`;
            pieza.style.opacity = "0";
        });

        setTimeout(() => {
            if(pieza.parentNode){
                pieza.parentNode.removeChild(pieza);
            }
        }, 3500);
    }
}

window.onload = ()=>{

    generarNivel();

};