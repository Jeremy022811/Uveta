document.addEventListener("DOMContentLoaded", () => {
  const registroForm = document.querySelector(".form-container");

  registroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = registroForm.querySelector('input[type="text"]').value;
    const birthdate = registroForm.querySelector('input[type="date"]').value;
    const gender = registroForm.querySelector('select').value;
    const email = registroForm.querySelector('input[type="email"]').value;
    const password = registroForm.querySelector('input[type="password"]').value;

    const userData = { 
      username,
      birthdate, 
      gender, 
      email, 
      password 
    };
    localStorage.setItem("usuarioRegistrado", JSON.stringify(userData));

    alert("¡Registro exitoso!");
    window.location.href = "Login.html";
  });
});
