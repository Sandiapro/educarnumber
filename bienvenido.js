

let nombre =
localStorage.getItem(
    "nombreUsuario"
);

let avatar =
localStorage.getItem(
    "avatarUsuario"
);


if(!nombre){

    nombre = "InvitadoUsuario";
}

if(!avatar){

    avatar = "img/Avatar1.png";
}


document.getElementById(
    "nombreUsuario"
).textContent = nombre;


document.getElementById(
    "mensaje"
).innerHTML =

`🌟 Bienvenido ${nombre},<br>
¿estás listo para aprender? 🌟`;


document.getElementById(
    "avatarUsuario"
).src = avatar;


function hablarBienvenida(){

    window.speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(

        `Bienvenido ${nombre}. Me alegra verte aquí.`

    );

    speech.lang = "es-ES";

    speech.rate = 0.95;

    speech.pitch = 1.1;

    speech.volume = 1;

    speechSynthesis.speak(speech);
}


function hablarInstruccion(){

    const speech =
    new SpeechSynthesisUtterance(

        `Presiona el botón para comenzar la actividad o experiencia.`

    );

    speech.lang = "es-ES";

    speech.rate = 0.95;

    speech.pitch = 1.05;

    speech.volume = 1;

    speechSynthesis.speak(speech);
}

function reproducirVoces(){

    hablarBienvenida();

    setTimeout(() => {

        hablarInstruccion();

    }, 2500);
}


window.onload = () => {

    reproducirVoces();
};

function ir4toBasico(){

    window.location.href =
    "juegos4to.html";
}