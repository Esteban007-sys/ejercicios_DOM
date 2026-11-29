// 1. Capturamos el formulario, los inputs y los mensajes
const formulario = document.getElementById("formulario-registro");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputEdad = document.getElementById("edad");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");
const errorEdad = document.getElementById("error-edad");
const mensajeExito = document.getElementById("mensaje-exito");

// 2. Escuchamos el evento "submit" sobre el <form>
formulario.addEventListener("submit", (e) => {
  // Evitamos que la página se recargue
  e.preventDefault();

  // Limpiamos mensajes anteriores antes de volver a validar
  errorNombre.textContent = "";
  errorCorreo.textContent = "";
  errorEdad.textContent = "";
  mensajeExito.classList.remove("visible");

  let esValido = true;

  // Validar nombre
  const nombre = inputNombre.value.trim();
  if (nombre === "") {
    errorNombre.textContent = "El nombre es obligatorio.";
    esValido = false;
  }

  // Validar correo
  const correo = inputCorreo.value.trim();
  if (correo === "" || !correo.includes("@")) {
    errorCorreo.textContent = "Escribe un correo válido que incluya @.";
    esValido = false;
  }

  // Validar edad
  const edadTexto = inputEdad.value.trim();
  const edad = Number(edadTexto);
  if (edadTexto === "" || isNaN(edad) || edad < 18) {
    errorEdad.textContent = "Debes tener al menos 18 años.";
    esValido = false;
  }

  // Si todos los campos pasaron las reglas
  if (esValido) {
    mensajeExito.textContent = "Registro completado correctamente";
    mensajeExito.classList.add("visible");
    formulario.reset();
  }
});