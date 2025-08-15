// Menú de usuario
const userIcon = document.getElementById('userIcon');
const userMenu = document.getElementById('userMenu');

userIcon.addEventListener('click', () => {
  userMenu.classList.toggle('show');
});

document.addEventListener('click', function (event) {
  if (!userMenu.contains(event.target) && !userIcon.contains(event.target)) {
    userMenu.classList.remove('show');
  }
});

// Menú de hamburguesa (☰)
const hamburgerBtn = document.getElementById('hamburgerMenuBtn');
const hamburgerMenu = document.getElementById('hamburgerMenu');

hamburgerBtn.addEventListener('click', () => {
  hamburgerMenu.classList.toggle('show');
});

document.addEventListener('click', function (event) {
  if (!hamburgerMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
    hamburgerMenu.classList.remove('show');
  }
});


// Seleccionar elementos
const themeToggle = document.getElementById("themeToggle");
const colorPanel = document.getElementById("colorPanel");
const colorOptions = document.querySelectorAll(".color-option");

// Mostrar/ocultar panel de colores
themeToggle.addEventListener("click", (e) => {
  e.preventDefault();
  colorPanel.classList.toggle("show");
});

// Cambiar tema al hacer clic en una opción
colorOptions.forEach(option => {
  option.addEventListener("click", () => {
    const theme = option.getAttribute("data-theme");

    // Eliminar otros temas del body
    document.body.classList.remove("theme-dark", "theme-light", "theme-red", "theme-blue", "theme-purple");

    // Agregar el nuevo tema
    document.body.classList.add(theme);

     // Cambiar logo según tema
    const logo = document.querySelector(".logo");
    if (theme === "theme-dark") {
      logo.src = "./public/images/LogoG.png";
    } else if (theme === "theme-light") {
      logo.src = "./public/images/logoG.png";
    } else if (theme === "theme-red") {
      logo.src = "./public/images/logo_rojo.png";
    }else if (theme === "theme-blue") {
      logo.src = "./public/images/logo_azul.png";
    }else if (theme === "theme-purple") {
      logo.src = "./public/images/logo_morado.png";
    }

    // Guardar preferencia en localStorage
    localStorage.setItem("selectedTheme", theme);

    // Ocultar el panel después de seleccionar
    colorPanel.classList.remove("show");
  });
});

// Cargar tema guardado al iniciar
const savedTheme = localStorage.getItem("selectedTheme");
if (savedTheme) {
  document.body.classList.add(savedTheme);
}
