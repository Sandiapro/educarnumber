window.addEventListener("load", () => {
    const welcomeText = "Bienvenida al menú de juegos. Selecciona un juego para comenzar la aventura matemática con My Little Pony.";
    if (window.speechSynthesis) {
        const message = new SpeechSynthesisUtterance(welcomeText);
        message.lang = "es-ES";
        message.rate = 0.95;
        message.pitch = 1.05;
        window.speechSynthesis.speak(message);
    }
});
