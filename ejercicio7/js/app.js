// 1. Capturamos el input de contraseña y el párrafo del mensaje
const inputPassword = document.getElementById("input-password");
const mensajeFuerza = document.getElementById("mensaje-fuerza");

// 2. Escuchamos el evento "input" en tiempo real
inputPassword.addEventListener("input", () => {
  const longitud = inputPassword.value.length;

  // Limpiamos las clases de color previas
  mensajeFuerza.classList.remove("corta", "aceptable", "fuerte");

  // Si borró todo y quedó vacío
  if (longitud === 0) {
    mensajeFuerza.textContent = "Escribe al menos 6 caracteres.";
    return;
  }

  // Evaluamos los rangos de seguridad
  if (longitud < 6) {
    mensajeFuerza.textContent = "Contraseña muy corta";
    mensajeFuerza.classList.add("corta");
  } else if (longitud <= 9) {
    mensajeFuerza.textContent = "Contraseña aceptable";
    mensajeFuerza.classList.add("aceptable");
  } else {
    mensajeFuerza.textContent = "Contraseña fuerte";
    mensajeFuerza.classList.add("fuerte");
  }
});