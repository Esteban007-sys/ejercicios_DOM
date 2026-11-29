const inputNombre =document.getElementById("inputNombre");
const btnSaludar = document.getElementById("btnSaludar");
const mensajeSaludo = document.getElementById("mensajeSaludo");

btnSaludar.addEventListener("click", () => {
const nombre = inputNombre.value.trim();
if (nombre === "") {
  mensajeSaludo.textContent = "Por favor, escribe primero tu nombre.";
  mensajeSaludo.className = "error";
} else {
  mensajeSaludo.textContent = `¡Hola, ${nombre}! Bienvenid@.`;
  mensajeSaludo.className = "exito";
}
});

