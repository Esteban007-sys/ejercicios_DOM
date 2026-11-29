// 1. Capturamos el input y el párrafo de resultado
const inputTarea = document.getElementById("input-tarea");
const resultado = document.getElementById("resultado");

// 2. Escuchamos el evento "keydown" (cuando se presiona una tecla)
inputTarea.addEventListener("keydown", (e) => {
  // Verificamos si la tecla presionada fue exactamente "Enter"
  if (e.key === "Enter") {
    const tarea = inputTarea.value.trim();

    // Validamos que no haya presionado Enter con el campo vacío
    if (tarea === "") {
      resultado.textContent = "Por favor escribe una tarea antes de presionar Enter.";
      return; // Detiene la función aquí para no continuar
    }

    // Mostramos el mensaje y limpiamos el input
    resultado.textContent = `Nueva tarea: ${tarea}`;
    inputTarea.value = "";
  }
});