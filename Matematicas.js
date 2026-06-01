/* ========================================
            VARIABLES
======================================== */

const vagones =
document.querySelectorAll(
".vagon"
);

const numeros =
document.querySelectorAll(
".numero"
);

const puntosTexto =
document.getElementById(
"puntos"
);

const mensaje =
document.getElementById(
"mensaje"
);

const btnComprobar =
document.getElementById(
"btnComprobar"
);

const btnNuevo =
document.getElementById(
"btnNuevo"
);

const tren =
document.getElementById(
"tren"
);

let puntos = 0;

let arrastrado = null;

let avance = 0;


/* ========================================
            VOZ
======================================== */

function hablar(texto){

    speechSynthesis.cancel();

    const voz =
    new SpeechSynthesisUtterance(
        texto
    );

    voz.lang = "es-ES";

    voz.rate = 0.95;

    voz.pitch = 1;

    speechSynthesis.speak(
        voz
    );
}


/* ========================================
        GENERAR NÚMEROS
======================================== */

function generarNivel(){

    let lista = [];

    while(lista.length < 3){

        let numero =
        Math.floor(
            Math.random() * 9000
        ) + 1000;

        if(
            !lista.includes(
                numero
            )
        ){
            lista.push(
                numero
            );
        }
    }

    lista.sort(
        () =>
        Math.random() - 0.5
    );

    numeros.forEach(
        (numero, i)=>{

            numero.textContent =
            lista[i];
        }
    );

    mensaje.textContent =
    "Arrastra los vagones y ordénalos de menor a mayor.";

    hablar(
    "Ordena los números de menor a mayor"
    );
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
            }
        }
    );

});


/* ========================================
        COMPROBAR
======================================== */

btnComprobar.addEventListener(
"click",
()=>{

    const valores =
    [...numeros].map(
        n=>parseInt(
            n.textContent
        )
    );

    const ordenados =
    [...valores].sort(
        (a,b)=>a-b
    );

    const correcto =
    JSON.stringify(
        valores
    ) ===
    JSON.stringify(
        ordenados
    );

    if(correcto){

        puntos += 10;

        puntosTexto.textContent =
        puntos;

        mensaje.textContent =
        "🌟 ¡Excelente trabajo!";

        hablar(
        "Excelente trabajo"
        );

        avance += 120;

        tren.style.transform =
        `translateX(${avance}px)`;

    }else{

        mensaje.textContent =
        "❌ Inténtalo nuevamente";

        hablar(
        "Inténtalo nuevamente"
        );
    }

});
/* ========================================
        NUEVO NIVEL
======================================== */

btnNuevo.addEventListener(
"click",
()=>{

    generarNivel();
});


/* ========================================
        INICIO
======================================== */

window.onload = ()=>{

    generarNivel();

};