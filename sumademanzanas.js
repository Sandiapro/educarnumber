const inicio = document.getElementById("inicio");

const juego = document.getElementById("juego");

const btnComenzar =
document.getElementById("btnComenzar");

const num1 =
document.getElementById("num1");

const num2 =
document.getElementById("num2");

const operador =
document.getElementById("operador");

const puntos =
document.getElementById("puntos");

const intentos =
document.getElementById("intentos");

const options =
document.getElementById("options");

const dropZone =
document.getElementById("dropZone");

const progressClouds = document.getElementById("progressClouds");
const questionBoxEl = document.getElementById("questionBox");

const correcto =
document.getElementById("correcto");

const incorrecto =
document.getElementById("incorrecto");

const triste =
document.getElementById("triste");

const finalBtn =
document.getElementById("finalBtn");

const resultadoFinal =
document.getElementById("resultadoFinal");

const finalCorrectas =
document.getElementById("finalCorrectas");

const finalIncorrectas =
document.getElementById("finalIncorrectas");

const finalPuntaje =
document.getElementById("finalPuntaje");

const mensajeFinal =
document.getElementById("mensajeFinal");

/* VARIABLES */

let score = 0;

let respuestaCorrecta = 0;

let ejerciciosCompletados = 0;

const totalEjercicios = 4;

let respuestasCorrectas = 0;

let respuestasIncorrectas = 0;

let oportunidades = 2;

/* AUDIO INICIAL */

window.addEventListener(

  "load",

  ()=>{

    setTimeout(()=>{

      hablar(

        "Bienvenida. Este es el juego de suma y resta. Presiona comenzar para iniciar."

      );

    },1000);

  }

);

/* COMENZAR */

btnComenzar.addEventListener(

  "click",

  ()=>{

    inicio.classList.add(
      "oculto"
    );

    juego.classList.remove(
      "oculto"
    );

    hablar(

      "Comencemos. Arrastra el número correcto."

    );

    renderProgressClouds();

    generarPregunta();

  }

);

function renderProgressClouds(){
  if(!progressClouds) return;
  progressClouds.innerHTML = '';
  for(let i=0;i<totalEjercicios;i++){
    const c = document.createElement('div');
    c.className = 'cloud';
    c.textContent = i+1;
    progressClouds.appendChild(c);
  }
}

/* GENERAR */

function generarPregunta(){

  options.innerHTML = "";

  dropZone.innerHTML = "?";

  dropZone.classList.remove(
    "correcto",
    "error"
  );

  oportunidades = 2;

  intentos.textContent =
  oportunidades;

  let a =
  Math.floor(Math.random()*10)+1;

  let b =
  Math.floor(Math.random()*10)+1;

  let tipo =
  Math.random() > 0.5
  ? "+"
  : "-";

  let resultado;

  if(tipo === "+"){

    resultado = a + b;

  }

  else{

    if(a < b){

      [a,b] = [b,a];

    }

    resultado = a - b;

  }

  respuestaCorrecta =
  resultado;

  num1.textContent = a;

  num2.textContent = b;

  operador.textContent =
  tipo;

  // Animación de aparición de la pregunta
  if(questionBoxEl){
    questionBoxEl.classList.remove('pop');
    setTimeout(()=> questionBoxEl.classList.add('pop'), 20);
  }

  let respuestas = [

    resultado,

    resultado + 1,

    resultado - 1

  ];

  respuestas.sort(

    ()=>Math.random()-0.5

  );

  const colores = [

    "pink",
    "purple",
    "yellow"

  ];

  respuestas.forEach((num,index)=>{

    const div =
    document.createElement("div");

    div.classList.add(
      "number"
    );

    div.classList.add(
      colores[index]
    );

    div.innerHTML = `<img src="img/Avatar${(index%3)+1}.png" alt=""><span class="num-value">${num}</span>`;

   div.draggable = true;

/* AUDIO NUMERO */

div.addEventListener(

  "click",

  ()=>{

    hablar(
      "Número " + num
    );

  }

);

div.addEventListener(

  "dragstart",

  (e)=>{

    e.dataTransfer.setData(
      "text",
      num
    );

  }

);

    options.appendChild(div);

  });

}

/* DRAG */

dropZone.addEventListener(

  "dragover",

  (e)=>{

    e.preventDefault();

  }

);

/* SOLTAR */

dropZone.addEventListener(

  "drop",

  (e)=>{

    e.preventDefault();

    const valor = Number(

      e.dataTransfer.getData(
        "text"
      )

    );

    dropZone.classList.remove(
      "correcto",
      "error"
    );

    /* CORRECTO */

    if(
      valor === respuestaCorrecta
    ){

      correcto.play();

      score += 10;

      respuestasCorrectas++;

      ejerciciosCompletados++;

      // Marcar nube de progreso como completada
      const clouds = document.querySelectorAll('.progress-clouds .cloud');
      if(clouds && clouds[ejerciciosCompletados-1]){
        clouds[ejerciciosCompletados-1].classList.add('done');
      }

      puntos.textContent =
      score;

      dropZone.innerHTML =
      valor;

      dropZone.classList.add(
        "correcto"
      );

      hablar(
        "Muy bien."
      );

      confetti({

        particleCount:100,

        spread:90,

        origin:{ y:0.6 }

      });

      if(

        ejerciciosCompletados
        >=
        totalEjercicios

      ){

        setTimeout(()=>{

          mostrarRetroalimentacion();

        },1500);

        return;

      }

      setTimeout(()=>{

        generarPregunta();

      },1500);

    }

    /* INCORRECTO */

    else{

      incorrecto.play();

      triste.play();

      respuestasIncorrectas++;

      oportunidades--;

      score -= 5;

      if(score < 0){

        score = 0;

      }

      puntos.textContent =
      score;

      intentos.textContent =
      oportunidades;

      dropZone.innerHTML =
      "❌";

      dropZone.classList.add(
        "error"
      );

      hablar(
        "Oh no. Respuesta incorrecta."
      );

      if(
        oportunidades <= 0
      ){

        ejerciciosCompletados++;

        hablar(
          "Se acabaron los intentos."
        );

        setTimeout(()=>{

          if(
            ejerciciosCompletados
            >=
            totalEjercicios
          ){

            mostrarRetroalimentacion();

          }

          else{

            generarPregunta();

          }

        },1500);

        return;

      }

      setTimeout(()=>{

        dropZone.innerHTML =
        "?";

        dropZone.classList.remove(
          "error"
        );

      },1200);

    }

  }

);

/* RESULTADO FINAL */

function mostrarRetroalimentacion(){

  let mensaje = "";

  if(
    respuestasCorrectas
    ===
    totalEjercicios
  ){

    mensaje =
    "Excelente trabajo.";

  }

  else if(
    respuestasCorrectas >= 2
  ){

    mensaje =
    "Muy bien. Sigue así.";

  }

  else{

    mensaje =
    "Sigue practicando.";

  }

  hablar(

    "Actividad terminada. " +

    "Tuviste " +

    respuestasCorrectas +

    " respuestas correctas y " +

    respuestasIncorrectas +

    " errores."

  );

  confetti({

    particleCount:400,

    spread:180

  });

  resultadoFinal.classList.remove(
    "oculto"
  );

  finalCorrectas.textContent =
  respuestasCorrectas;

  finalIncorrectas.textContent =
  respuestasIncorrectas;

  finalPuntaje.textContent =
  score;

  mensajeFinal.textContent =
  mensaje;

  finalBtn.style.display =
  "block";

}

/* BOTON FINAL */

finalBtn.addEventListener(

  "click",

  ()=>{

    localStorage.setItem("pony-complete-4", "true");

    alert(
      "🎉 Excelente trabajo 🎉"
    );

  }

);

/* HABLAR */

function hablar(texto){

  speechSynthesis.cancel();

  const voz =

  new SpeechSynthesisUtterance(
    texto
  );

  voz.lang = "es-ES";

  voz.rate = 0.9;

  voz.pitch = 1.2;

  speechSynthesis.speak(voz);

}