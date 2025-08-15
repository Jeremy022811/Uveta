document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".form-container");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    const userData = JSON.parse(localStorage.getItem("usuarioRegistrado"));

    if (!userData) {
      alert("No hay usuarios registrados. Regístrate primero.");
      return;
    }

    if (email === userData.email && password === userData.password) {
      alert("Inicio de sesión exitoso.");
      window.location.href = "./Uveta.html";
    } else {
      alert("Correo o contraseña incorrectos.");
    }
  });
});

