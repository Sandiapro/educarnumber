/* ========================================
        AUDIO DE CELEBRACIÓN
======================================== */

window.addEventListener("load", () => {

    const audio =
    document.getElementById(
    "audioCelebracion"
    );

    if(audio){

        audio.volume = 0.8;

        audio.play().catch(() => {

            console.log(
            "El navegador bloqueó el audio automático."
            );

        });

    }

    hablarFelicitacion();

});

/* ========================================
        VOZ DE FELICITACIÓN
======================================== */

function hablarFelicitacion(){

    if(!window.speechSynthesis){
        return;
    }

    const mensaje =

    "¡Felicitaciones! Has completado todas las actividades. Tu esfuerzo y dedicación te ayudaron a superar todos los desafíos. Sigue aprendiendo y brillando cada día.";

    const voz =
    new SpeechSynthesisUtterance(
    mensaje
    );

    voz.lang = "es-ES";

    voz.rate = 0.95;

    voz.pitch = 1.2;

    voz.volume = 1;

    speechSynthesis.speak(
    voz
    );

}

/* ========================================
            CONFETI
======================================== */

const contenedor =
document.getElementById(
"confeti-container"
);

function crearConfeti(){

    const confeti =
    document.createElement(
    "div"
    );

    confeti.className =
    "confeti";

    confeti.style.left =
    Math.random()*100 +
    "vw";

    confeti.style.width =
    (Math.random()*10+8)
    +"px";

    confeti.style.height =
    confeti.style.width;

    confeti.style.background =
    `hsl(${Math.random()*360},100%,50%)`;

    confeti.style.animationDuration =
    (Math.random()*3+2)
    +"s";

    contenedor.appendChild(
    confeti
    );

    setTimeout(()=>{

        confeti.remove();

    },5000);

}

setInterval(
crearConfeti,
50
);

/* ========================================
        ESTRELLAS MÁGICAS
======================================== */

function crearEstrella(){

    const estrella =
    document.createElement(
    "div"
    );

    estrella.className =
    "estrella-magica";


    estrella.innerHTML =

    iconos[
        Math.floor(
        Math.random() *
        iconos.length
        )
    ];

    estrella.style.left =
    Math.random()*100 +
    "vw";

    estrella.style.fontSize =
    (Math.random()*20+20)
    +"px";

    estrella.style.animationDuration =
    (Math.random()*4+3)
    +"s";

    document.body.appendChild(
    estrella
    );
    setTimeout(()=>{

        estrella.remove();

    },7000);

}

setInterval(
crearEstrella,
300
);