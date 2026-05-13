let avatarSeleccionado = null;

// Audios
const audioError = new Audio("audio/error.mp3");
const audioAvatar = new Audio("audio/avatar.mp3");

// Voz
function hablar(texto) {
  const speech = new SpeechSynthesisUtterance(texto);
  speech.lang = "es-ES";
  speechSynthesis.speak(speech);
}

// Seleccionar avatar
function seleccionarAvatar(elemento) {
  document.querySelectorAll(".avatar-item").forEach(a => 
    a.classList.remove("selected")
  );

  elemento.classList.add("selected");
  avatarSeleccionado = elemento;

  audioAvatar.play();
  hablar("Avatar seleccionado");
}

// Validación
function validarIngreso() {
  const nombre = document.getElementById("nombre").value.trim();

  if (!nombre || !avatarSeleccionado) {
    audioError.play();
    hablar("Debes escribir tu nombre y seleccionar un avatar");
    return;
  }

  // Guardar datos
  localStorage.setItem("nombre", nombre);

  // Mensaje
  hablar(`Bienvenido ${nombre}`);

  // Confetti
  lanzarConfetti();

  // Redirigir después de 2 segundos
  setTimeout(() => {
    window.location.href = "bienvenido.html";
  }, 2000);
}

// Confetti
function lanzarConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let piezas = [];

  for (let i = 0; i < 150; i++) {
    piezas.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 50,
      color: `hsl(${Math.random() * 360},100%,50%)`
    });
  }

  function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    piezas.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    actualizar();
  }

  function actualizar() {
    piezas.forEach(p => {
      p.y += Math.cos(p.d) + 1;
      p.x += Math.sin(p.d);

      if (p.y > canvas.height) {
        p.y = 0;
        p.x = Math.random() * canvas.width;
      }
    });
  }

  setInterval(dibujar, 20);
}