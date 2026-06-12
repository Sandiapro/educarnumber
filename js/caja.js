const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress");
const livesElement = document.getElementById("lives");

const player = document.getElementById("player");

const messageOverlay = document.getElementById("message");
const messageTitle = document.getElementById("message-title");
const messageText = document.getElementById("message-text");

const restartButton = document.getElementById("restart");

const correctSound =
document.getElementById("sound-correct");

const wrongSound =
document.getElementById("sound-wrong");

const questions =
Array.from(
document.querySelectorAll(".cloud-question")
);

const totalQuestions =
questions.length;

let score = 0;
let completed = 0;
let playerStep = 0;
let currentAttempts = 0;

// ===========================
// VIDAS
// ===========================

function updateLives(){

    const maxLives = 2;

    const remaining =
    Math.max(
        0,
        maxLives - currentAttempts
    );

    livesElement.textContent =
        "❤️".repeat(remaining) +
        "🤍".repeat(maxLives - remaining);
}

// ===========================
// PROGRESO
// ===========================

function updateProgress(){

    progressBar.style.width =
    `${(completed / totalQuestions) * 100}%`;

}

// ===========================
// SONIDOS
// ===========================

function playSound(audio){

    if(!audio) return;

    audio.currentTime = 0;

    audio.play()
    .catch(() => {});

}

// ===========================
// MOVIMIENTO
// ===========================

function animatePlayerForward(){

    playerStep += 140;

    player.style.transform =
    `translate(-50%, -50%)
    translateX(${playerStep}px)`;

}

// ===========================
// MENSAJE
// ===========================

function showMessage(title,text){

    messageTitle.textContent = title;
    messageText.textContent = text;

    messageOverlay.classList.remove("hidden");

}

// ===========================
// RESPUESTA CORRECTA
// ===========================

function handleCorrect(question,button){

    question.dataset.answered = "true";

    score += 10;
    completed++;

    scoreElement.textContent = score;

    playSound(correctSound);

    button.classList.add(
        "correct-answer"
    );

    animatePlayerForward();

    updateProgress();

    currentAttempts = 0;

    updateLives();

    question.classList.add(
        "disappear"
    );

    setTimeout(() => {

        question.style.display =
        "none";

    },500);

    // FIN DEL JUEGO

    if(completed === totalQuestions){

        setTimeout(() => {

            showMessage(
                "🏆 ¡Felicidades!",
                `Completaste el nivel con ${score} puntos.`
            );

        },700);

    }

}

// ===========================
// RESPUESTA INCORRECTA
// ===========================

function handleWrong(question,button){

    currentAttempts++;

    updateLives();

    playSound(wrongSound);

    button.classList.add(
        "wrong-answer"
    );

    setTimeout(() => {

        button.classList.remove(
            "wrong-answer"
        );

    },400);

    if(currentAttempts >= 2){

        setTimeout(() => {

            showMessage(
                "😢 Inténtalo otra vez",
                "Te quedaste sin vidas."
            );

            restartButton.textContent =
            "🔄 Reintentar";

        },500);

    }

}

// ===========================
// BOTONES RESPUESTA
// ===========================

questions.forEach(question => {

    const buttons =
    question.querySelectorAll(
        ".answer"
    );

    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                if(
                    question.dataset.answered
                    === "true"
                ){
                    return;
                }

                if(
                    button.dataset.correct
                    === "true"
                ){

                    handleCorrect(
                        question,
                        button
                    );

                }else{

                    handleWrong(
                        question,
                        button
                    );

                }

            }
        );

    });

});

// ===========================
// BOTÓN FINAL
// ===========================

restartButton.addEventListener(
    "click",
    () => {

        if(completed === totalQuestions){

            window.location.href =
            "todos.html";

        }else{

            location.reload();

        }

    }
);

// ===========================
// INICIO
// ===========================

updateLives();
updateProgress();
updateProgress();