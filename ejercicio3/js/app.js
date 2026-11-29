// 1. Capturamos el textarea y el párrafo de vista previa
const campoTexto = document.getElementById("campo-texto");
const textoPreview = document.getElementById("texto-preview");

// 2. Escuchamos el evento "input" (se activa con cada letra escrita o borrada)
campoTexto.addEventListener("input", () => {
  const textoActual = campoTexto.value;

  // Si está vacío, mostramos el texto por defecto; si no, lo que escribió el usuario
  if (textoActual === "") {
    textoPreview.textContent = "Tu texto aparecerá aquí...";
  } else {
    textoPreview.textContent = textoActual;
  }
});