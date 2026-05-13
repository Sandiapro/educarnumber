   // Obtener datos guardados
    let nombre = localStorage.getItem("nombreUsuario");
    let avatar = localStorage.getItem("avatarUsuario");

    // Valores por defecto
    if(!nombre){
        nombre = {nombre};
    }

    if(!avatar){
        avatar = "https://i.imgur.com/4Z7Dz6F.png";
    }

    // Mostrar datos
    document.getElementById("nombreUsuario").textContent = nombre;

    document.getElementById("mensaje").innerHTML =
    `🌟 Bienvenido ${nombre},
    ¿estás listo para aprender? 🌟`;

    document.getElementById("avatar").src = avatar;
