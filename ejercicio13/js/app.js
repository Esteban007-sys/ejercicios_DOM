// 1. Capturamos la imagen grande, el título y TODAS las miniaturas
const imagenGrande = document.getElementById("imagen-grande");
const tituloImagen = document.getElementById("titulo-imagen");
const miniaturas = document.querySelectorAll(".miniatura");

// 2. Recorremos cada miniatura para asignarle su evento clic
miniaturas.forEach((miniatura) => {
  miniatura.addEventListener("click", () => {
    // Actualizamos la imagen grande y su atributo alt
    imagenGrande.src = miniatura.src;
    imagenGrande.alt = miniatura.alt;

    // Leemos el atributo data-titulo de la miniatura tocada
    tituloImagen.textContent = miniatura.dataset.titulo;

    // Reto extra: quitamos la clase "activa" de todas y se la ponemos solo a esta
    miniaturas.forEach((item) => item.classList.remove("activa"));
    miniatura.classList.add("activa");
  });
});