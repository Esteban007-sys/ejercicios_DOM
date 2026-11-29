// 1. Capturamos las luces, el mensaje y los botones
const luzRoja = document.getElementById("luz-roja");
const luzAmarilla = document.getElementById("luz-amarilla");
const luzVerde = document.getElementById("luz-verde");
const mensajeEstado = document.getElementById("mensaje-estado");

const btnRojo = document.getElementById("btn-rojo");
const btnAmarillo = document.getElementById("btn-amarillo");
const btnVerde = document.getElementById("btn-verde");

// 2. Función auxiliar para apagar todas las luces antes de prender una
function apagarTodas() {
  luzRoja.classList.remove("encendida-roja");
  luzAmarilla.classList.remove("encendida-amarilla");
  luzVerde.classList.remove("encendida-verde");
}

// 3. Eventos de cada botón
btnRojo.addEventListener("click", () => {
  apagarTodas();
  luzRoja.classList.add("encendida-roja");
  mensajeEstado.textContent = "Detente";
});

btnAmarillo.addEventListener("click", () => {
  apagarTodas();
  luzAmarilla.classList.add("encendida-amarilla");
  mensajeEstado.textContent = "Precaución";
});

btnVerde.addEventListener("click", () => {
  apagarTodas();
  luzVerde.classList.add("encendida-verde");
  mensajeEstado.textContent = "Puedes avanzar";
});