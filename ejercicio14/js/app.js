// 1. Capturamos los inputs y botones
const inputPresupuesto = document.getElementById("input-presupuesto");
const inputNombreGasto = document.getElementById("input-nombre-gasto");
const inputValorGasto = document.getElementById("input-valor-gasto");
const btnAgregar = document.getElementById("btn-agregar");

// 2. Capturamos los elementos del resumen, alertas y lista
const mensajeError = document.getElementById("mensaje-error");
const resumenPresupuesto = document.getElementById("resumen-presupuesto");
const resumenGastado = document.getElementById("resumen-gastado");
const resumenRestante = document.getElementById("resumen-restante");
const alertaExceso = document.getElementById("alerta-exceso");
const listaGastos = document.getElementById("lista-gastos");

// 3. Variables de estado en memoria
let presupuestoInicial = 0;
let totalGastado = 0;

// 4. Función que recalcula y actualiza el resumen en pantalla
function actualizarResumen() {
  const restante = presupuestoInicial - totalGastado;

  resumenPresupuesto.textContent = `$${presupuestoInicial.toLocaleString("es-CO")}`;
  resumenGastado.textContent = `$${totalGastado.toLocaleString("es-CO")}`;
  resumenRestante.textContent = `$${restante.toLocaleString("es-CO")}`;

  // Reto extra: validar si se superó el presupuesto
  if (restante < 0) {
    resumenRestante.classList.add("negativo");
    alertaExceso.textContent = "Has superado tu presupuesto";
  } else {
    resumenRestante.classList.remove("negativo");
    alertaExceso.textContent = "";
  }
}

// 5. Escuchar cambios en el presupuesto inicial en tiempo real
inputPresupuesto.addEventListener("input", () => {
  const valor = parseFloat(inputPresupuesto.value);
  presupuestoInicial = isNaN(valor) || valor < 0 ? 0 : valor;
  actualizarResumen();
});

// 6. Escuchar clic para agregar un gasto
btnAgregar.addEventListener("click", () => {
  const nombre = inputNombreGasto.value.trim();
  const valor = parseFloat(inputValorGasto.value);

  // Validaciones
  if (nombre === "") {
    mensajeError.textContent = "Escribe el nombre del gasto.";
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    mensajeError.textContent = "Ingresa un valor válido mayor a 0.";
    return;
  }

  mensajeError.textContent = "";

  // Sumamos el gasto al acumulador y creamos el <li>
  totalGastado += valor;

  const item = document.createElement("li");
  item.innerHTML = `
    <span>${nombre}</span>
    <strong>$${valor.toLocaleString("es-CO")}</strong>
  `;
  listaGastos.appendChild(item);

  // Actualizamos resumen y limpiamos inputs de gasto
  actualizarResumen();
  inputNombreGasto.value = "";
  inputValorGasto.value = "";
  inputNombreGasto.focus();
});