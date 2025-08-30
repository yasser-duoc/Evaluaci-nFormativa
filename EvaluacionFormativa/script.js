document.getElementById("formRegistro").addEventListener("submit", function(e) {
  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  if (nombre.length <= 3) {
    alert("El nombre debe tener al menos 3 caracteres");
    e.preventDefault();
  } else if (!email.includes("@")) {
    alert("Ingrese un correo válido");
    e.preventDefault();
  } else if (password.length <= 6) {
    alert("La contraseña debe tener mínimo 6 caracteres");
    e.preventDefault();
  }
});