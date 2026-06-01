/* =========================================
                VARIABLES
========================================= */

let avatarSeleccionado = false;

let avatarElegido = "";

/* =========================================
                AUDIOS
========================================= */

const audioAvatar =
new Audio("audio/avatar_seleccionado.wav");

const audioError =
new Audio("audio/error_validacion.wav");

const audioBien =
new Audio("audio/bien_hecho.wav");

/* =========================================
                VOCES
========================================= */

function reproducirVoz(texto){

    window.speechSynthesis.cancel();

    const mensaje =
    new SpeechSynthesisUtterance();

    mensaje.text = texto;

    mensaje.lang = "es-ES";

    mensaje.volume = 1;

    mensaje.rate = 1;

    mensaje.pitch = 1.2;

    window.speechSynthesis.speak(mensaje);
}

/* =========================================
            SELECCIONAR AVATAR
========================================= */

function seleccionarAvatar(elemento){

    document
    .querySelectorAll(".avatar-item")
    .forEach(avatar => {

        avatar.classList.remove("active");
    });

    elemento.classList.add("active");

    avatarSeleccionado = true;

    const imagen =
    elemento.querySelector("img");

    if(imagen){

        avatarElegido = imagen.src;
    }

    audioAvatar.pause();

    audioAvatar.currentTime = 0;

    audioAvatar.play();

    reproducirVoz(
        "Avatar seleccionado"
    );

    actualizarBoton();
}

/* =========================================
            ACTUALIZAR BOTÓN
========================================= */

function actualizarBoton(){

    const nombre =
    document
    .getElementById("nombre")
    .value
    .trim();

    const boton =
    document.querySelector(".login-btn");

    if(nombre === "" || !avatarSeleccionado){

        boton.disabled = true;

        boton.style.opacity = "0.5";

        boton.style.cursor = "not-allowed";
    }

    else{

        boton.disabled = false;

        boton.style.opacity = "1";

        boton.style.cursor = "pointer";
    }
}

/* =========================================
            DETECTAR ESCRITURA
========================================= */

document
.getElementById("nombre")
.addEventListener(
    "input",
    actualizarBoton
);

/* =========================================
              VALIDAR INGRESO
========================================= */

function validarIngreso(){

    const nombre =
    document
    .getElementById("nombre")
    .value
    .trim();

    /* =================================
        FALTA NOMBRE Y AVATAR
    ================================= */

    if(nombre === "" && !avatarSeleccionado){

        audioError.pause();

        audioError.currentTime = 0;

        audioError.play();

        reproducirVoz(
            "Debes ingresar un nombre de usuario y seleccionar un personaje"
        );

        return;
    }

    /* =================================
        FALTA SOLO NOMBRE
    ================================= */

    if(nombre === ""){

        audioError.pause();

        audioError.currentTime = 0;

        audioError.play();

        reproducirVoz(
            "Necesitas ingresar tu usuario"
        );

        return;
    }

    /* =================================
        FALTA SOLO AVATAR
    ================================= */

    if(!avatarSeleccionado){

        audioError.pause();

        audioError.currentTime = 0;

        audioError.play();

        reproducirVoz(
            "Debes seleccionar un personaje"
        );

        return;
    }

    /* =================================
            TODO CORRECTO
    ================================= */

    audioBien.pause();

    audioBien.currentTime = 0;

    audioBien.play();

    reproducirVoz(
        `Bienvenido ${nombre}`
    );

    /* GUARDAR DATOS */

    localStorage.setItem(
        "nombreUsuario",
        nombre
    );

    localStorage.setItem(
        "avatarUsuario",
        avatarElegido
    );

    /* BOTÓN */

    const boton =
    document.querySelector(".login-btn");

    boton.innerHTML =
    "✨ Entrando... ✨";

    boton.disabled = true;

    /* SERPENTINAS */

    lanzarSerpentinas();

    /* ENTRAR */

    setTimeout(() => {

        window.location.href =
        "Bienvenido.html";

    }, 3500);
}

/* =========================================
              SERPENTINAS
========================================= */

function lanzarSerpentinas(){

    const canvas =
    document.getElementById("confetti");

    if(!canvas) return;

    const ctx =
    canvas.getContext("2d");

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

    let piezas = [];

    for(let i = 0; i < 200; i++){

        piezas.push({

            x:
            Math.random() * canvas.width,

            y:
            Math.random() * canvas.height - canvas.height,

            size:
            Math.random() * 8 + 4,

            speed:
            Math.random() * 3 + 2,

            color:
            `hsl(${Math.random()*360},100%,50%)`,

            angle:
            Math.random() * 10
        });
    }

    function dibujar(){

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        piezas.forEach(p => {

            ctx.fillStyle =
            p.color;

            ctx.fillRect(
                p.x,
                p.y,
                p.size,
                p.size
            );
        });

        actualizar();
    }

    function actualizar(){

        piezas.forEach(p => {

            p.y += p.speed;

            p.x +=
            Math.sin(p.angle);

            if(p.y > canvas.height){

                p.y = -20;

                p.x =
                Math.random() *
                canvas.width;
            }
        });
    }

    const animacion =
    setInterval(dibujar, 20);

    setTimeout(() => {

        clearInterval(animacion);

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }, 5000);
}

/* =========================================
      DESACTIVAR BOTÓN AL INICIO
========================================= */

window.onload = () => {

    actualizarBoton();
};