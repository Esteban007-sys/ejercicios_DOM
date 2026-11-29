// 1. Capturamos los elementos
const inputProducto = document.getElementById("input-producto");
const btnAgregar = document.getElementById("btn-agregar");
const mensajeError = document.getElementById("mensaje-error");
const listaCompras = document.getElementById("lista-compras");

// 2. Escuchamos el clic en Agregar
btnAgregar.addEventListener("click", () => {
  const producto = inputProducto.value.trim();

  // Reto extra: validar que no esté vacío sin usar alert()
  if (producto === "") {
    mensajeError.textContent = "Escribe el nombre de un producto antes de agregar.";
    inputProducto.focus();
    return;
  }

  // Si había un mensaje de error anterior, lo limpiamos
  mensajeError.textContent = "";

  // 3. Creamos el <li> en memoria, le ponemos el texto y lo metemos en el <ul>
  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = producto;
  listaCompras.appendChild(nuevoItem);

  // 4. Limpiamos el input y devolvemos el cursor adentro para seguir escribiendo
  inputProducto.value = "";
  inputProducto.focus();
});