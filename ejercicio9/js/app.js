// 1. Capturamos los 3 inputs
const inputNombre = document.getElementById("input-nombre");
const inputProfesion = document.getElementById("input-profesion");
const inputFoto = document.getElementById("input-foto");

// 2. Capturamos los 3 elementos de la tarjeta
const previewFoto = document.getElementById("preview-foto");
const previewNombre = document.getElementById("preview-nombre");
const previewProfesion = document.getElementById("preview-profesion");

const FOTO_DEFECTO = "https://placehold.co/150x150?text=Foto";

// 3. Actualizar nombre en tiempo real
inputNombre.addEventListener("input", () => {
  const valor = inputNombre.value.trim();
  previewNombre.textContent = valor !== "" ? valor : "Tu nombre";
});

// 4. Actualizar profesión en tiempo real
inputProfesion.addEventListener("input", () => {
  const valor = inputProfesion.value.trim();
  previewProfesion.textContent = valor !== "" ? valor : "Tu profesión";
});

// 5. Actualizar foto en tiempo real
inputFoto.addEventListener("input", () => {
  const url = inputFoto.value.trim();

  if (url === "") {
    previewFoto.src = FOTO_DEFECTO;
  } else {
    previewFoto.src = url;
  }
});

// Si la URL escrita no apunta a una imagen válida, restauramos la foto por defecto
previewFoto.addEventListener("error", () => {
  previewFoto.src = FOTO_DEFECTO;
});