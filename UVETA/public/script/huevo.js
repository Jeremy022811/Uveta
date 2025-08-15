document.getElementById("abrir-btn").addEventListener("click", function () {
    const premiosTexto = [
        "Mascota común",
        "Mascota especial",
        "Mascota Épica",
        "Mascota mítica",
        "Mascota Legendaria"
    ];

    const premiosImagen = [
        "./public/images/regalo1.png",
        "./public/images/regalo2.png",
        "./public/images/regalo3.png"
    ];

    const egg = document.getElementById("egg");
    const resultado = document.getElementById("resultado");

    resultado.textContent = "";

    // Animación
    egg.classList.add("girar");

    // Esperar 2 segundos
    setTimeout(() => {
        egg.classList.remove("girar");

        const randomIndex = Math.floor(Math.random() * premiosTexto.length);
        resultado.textContent = premiosTexto[randomIndex];

        // Cambiar imagen por premio
        const randomImgIndex = Math.floor(Math.random() * premiosImagen.length);
        egg.src = premiosImagen[randomImgIndex];
    }, 2000);
});



