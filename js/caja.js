// ===============================
// ELEMENTOS
// ===============================

const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress");
const livesElement = document.getElementById("lives");
const player = document.getElementById("player");
const messageOverlay = document.getElementById("message");
const messageTitle = document.getElementById("message-title");
const messageText = document.getElementById("message-text");
const restartButton = document.getElementById("restart");
const correctSound = document.getElementById("sound-correct");
const wrongSound = document.getElementById("sound-wrong");
const goal = document.getElementById("goal");

const questions = Array.from(document.querySelectorAll(".cloud-question"));
const totalQuestions = questions.length;

// ===============================
// VARIABLES
// ===============================

let score = 0;
let completed = 0;
let playerStep = 0;
let currentAttempts = 0;

const SUMA_RESTA_COUNT = 4;
let currentLevel = 1; // 🔥 1 = suma/resta, 2 = mult/div

let questionAttempts = {};

questions.forEach((q, index) => {
    questionAttempts[index] = { correct: 0, incorrect: 0 };
});


// ===============================
// HUD
// ===============================

function updateLives() {
    const maxAttempts = 2;
    const remaining = Math.max(0, maxAttempts - currentAttempts);

    livesElement.textContent =
        "❤️".repeat(remaining) +
        "🤍".repeat(maxAttempts - remaining);
}

function updateProgress() {
    const percent = (completed / totalQuestions) * 100;
    progressBar.style.width = `${percent}%`;
}


// ===============================
// SONIDOS
// ===============================

function playSound(audio) {
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
}


// ===============================
// TRANSICIÓN CINEMATOGRÁFICA
// ===============================

function showLevelTransition(callback) {

    const screen = document.getElementById("level-transition");

    if (!screen) {
        callback();
        return;
    }

    screen.classList.remove("hidden");

    setTimeout(() => {
        screen.classList.add("hidden");
        callback();
    }, 2800);
}


// ===============================
// MENSAJES
// ===============================

function showMessage(title, text) {
    messageTitle.textContent = title;
    messageText.textContent = text;
    messageOverlay.classList.remove("hidden");
}


// ===============================
// MOVIMIENTO RAINBOW
// ===============================

function animatePlayerForward() {
    playerStep += 120;
    player.style.transform =
        `translate(-50%, -50%) translateX(${playerStep}px)`;
}


// ===============================
// CAMBIO A NIVEL 2
// ===============================

function startLevel2() {

    currentLevel = 2;

    showLevelTransition(() => {

        showMessage(
            "🌈 Nivel 2 desbloqueado",
            "Ahora vienen Multiplicaciones y Divisiones"
        );

        // ocultar nivel 1
        questions.forEach((q, i) => {
            if (i < SUMA_RESTA_COUNT) q.style.display = "none";
        });

        // mostrar nivel 2
        let first = null;

        questions.forEach((q, i) => {
            if (i >= SUMA_RESTA_COUNT) {
                q.style.display = "none";
                if (!first) first = q;
            }
        });

        setTimeout(() => {
            if (first) {
                first.style.display = "";
                first.classList.add("appear");
            }
        }, 800);
    });
}


// ===============================
// RESPUESTA CORRECTA
// ===============================

function handleCorrect(question, button) {

    question.dataset.answered = "true";

    score += 10;
    completed++;

    const index = questions.indexOf(question);
    questionAttempts[index].correct++;

    scoreElement.textContent = score;

    button.classList.add("correct-answer");
    playSound(correctSound);
    animatePlayerForward();
    updateProgress();

    question.classList.add("disappear");

    setTimeout(() => {
        question.style.display = "none";
    }, 500);


    // =========================
    // PASAR A NIVEL 2
    // =========================
    if (completed === SUMA_RESTA_COUNT && currentLevel === 1) {
        setTimeout(() => startLevel2(), 800);
        currentAttempts = 0;
        updateLives();
        return;
    }


    // =========================
    // FIN DEL JUEGO
    // =========================
    if (completed === totalQuestions) {

        setTimeout(() => {

            showMessage(
                "🏆 ¡Campeón!",
                "Terminaste todo el juego"
            );

            displayResultsTable();

            if (goal) {
                goal.classList.add("unlocked");
                goal.onclick = () => {
                    window.location.href = "juego3.html";
                };
            }

        }, 800);

        return;
    }


    currentAttempts = 0;
    updateLives();
}


// ===============================
// RESPUESTA INCORRECTA
// ===============================

function handleWrong(question, button) {

    currentAttempts++;

    const index = questions.indexOf(question);
    questionAttempts[index].incorrect++;

    updateLives();

    button.classList.add("wrong-answer");

    setTimeout(() => {
        button.classList.remove("wrong-answer");
    }, 400);


    if (currentAttempts >= 2) {

        setTimeout(() => {

            showMessage(
                "😅 Intenta otra vez",
                "Se reiniciará el nivel"
            );

            setTimeout(() => {
                window.location.reload();
            }, 2000);

        }, 500);
    }
}


// ===============================
// EVENTOS
// ===============================

questions.forEach((question) => {

    const buttons = question.querySelectorAll(".answer");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            if (question.dataset.answered === "true") return;

            if (button.dataset.correct === "true") {
                handleCorrect(question, button);
            } else {
                handleWrong(question, button);
            }

        });

    });

});


// ===============================
// TABLA FINAL
// ===============================

function displayResultsTable() {

    const container = document.getElementById("results-table");
    if (!container) return;

    let html = `
        <table>
        <tr style="background:#6366f1;color:white;">
            <th>Operación</th>
            <th>Correctas</th>
            <th>Incorrectas</th>
        </tr>
    `;

    questions.forEach((q, i) => {

        const problem = q.querySelector("h2").textContent;

        html += `
            <tr>
                <td>${problem}</td>
                <td>${questionAttempts[i].correct}</td>
                <td>${questionAttempts[i].incorrect}</td>
            </tr>
        `;
    });

    html += "</table>";
    container.innerHTML = html;
}


// ===============================
// INICIO
// ===============================

updateLives();
updateProgress();