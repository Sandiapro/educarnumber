const gameCards = document.querySelectorAll('.card-link');
const progressFill = document.getElementById('progress-fill');
const completedCount = document.getElementById('completed-count');

const games = [
    { id: 1, key: 'pony-complete-1' },
    { id: 2, key: 'pony-complete-2' },
    { id: 3, key: 'pony-complete-3' },
    { id: 4, key: 'pony-complete-4' },
    { id: 5, key: 'pony-complete-5' },
    { id: 6, key: 'pony-complete-6' }
];

function getCompletionStatus(key) {
    return localStorage.getItem(key) === 'true';
}

function updateMenuStatus() {
    let completedGames = 0;

    games.forEach(game => {
        const statusElement = document.getElementById(`status-game-${game.id}`);
        const cardLink = document.querySelector(`.card-link[data-game="${game.id}"]`);
        const completed = getCompletionStatus(game.key);

        if (completed) {
            statusElement.textContent = 'Completado';
            cardLink.classList.add('card-complete');
            completedGames += 1;
        } else {
            statusElement.textContent = 'Pendiente';
            cardLink.classList.remove('card-complete');
        }
    });

    completedCount.textContent = completedGames;
    progressFill.style.width = `${(completedGames / games.length) * 100}%`;

    if (completedGames === games.length) {
        speak('¡Excelente! Has completado todos los juegos de 4° básico.');
    }
}

function speak(text) {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
}

window.addEventListener('DOMContentLoaded', () => {
    updateMenuStatus();
    speak('Bienvenido al menú de juegos de cuarto básico. Selecciona un juego para comenzar.');
});
