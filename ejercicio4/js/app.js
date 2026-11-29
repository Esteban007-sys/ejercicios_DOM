// 1. Capturamos el select y la tarjeta
const selectorColor = document.getElementById("selector-color");
const tarjeta = document.getElementById("tarjeta");

// 2. Escuchamos el evento "change" (cuando cambia la opción elegida)
selectorColor.addEventListener("change", () => {
  const colorElegido = selectorColor.value;

  // Quitamos cualquier clase de color anterior
  tarjeta.classList.remove("azul", "verde", "amarillo", "rosa");

  // Si el usuario eligió un color válido (no la opción vacía), agregamos esa clase
  if (colorElegido !== "") {
    tarjeta.classList.add(colorElegido);
  }
});