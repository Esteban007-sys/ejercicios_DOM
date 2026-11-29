// 1. Capturamos elementos del DOM
const inputTarea = document.getElementById("input-tarea");
const selectPrioridad = document.getElementById("select-prioridad");
const btnAgregar = document.getElementById("btn-agregar");
const mensajeError = document.getElementById("mensaje-error");
const contadorPendientes = document.getElementById("contador-pendientes");
const infoHover = document.getElementById("info-hover");
const listaTareas = document.getElementById("lista-tareas");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

// 2. Estado de la aplicación
let tareas = [];
let filtroActual = "todas";

// 3. Función principal que pinta las tareas según el filtro y actualiza el contador
function renderizarTareas() {
  // Actualizar contador de pendientes usando .filter()
  const pendientes = tareas.filter((t) => !t.completada).length;
  contadorPendientes.textContent = pendientes;

  // Filtrar qué tareas mostrar en pantalla
  const tareasFiltradas = tareas.filter((tarea) => {
    if (filtroActual === "pendientes") return !tarea.completada;
    if (filtroActual === "completadas") return tarea.completada;
    return true;
  });

  // Limpiar lista visual antes de volver a construirla
  listaTareas.innerHTML = "";

  tareasFiltradas.forEach((tarea) => {
    const li = document.createElement("li");
    li.className = `tarea-item ${tarea.completada ? "completada" : ""}`;

    // Reto extra: eventos mouseenter y mouseleave
    li.addEventListener("mouseenter", () => {
      const estadoTexto = tarea.completada ? "Completada" : "Pendiente";
      infoHover.textContent = `Tarea: "${tarea.texto}" | Prioridad: ${tarea.prioridad.toUpperCase()} | Estado: ${estadoTexto}`;
    });

    li.addEventListener("mouseleave", () => {
      infoHover.textContent = "Pasa el cursor sobre una tarea para ver detalles.";
    });

    // Contenido izquierdo (prioridad + nombre)
    const divInfo = document.createElement("div");
    divInfo.className = "tarea-info";

    const spanPrioridad = document.createElement("span");
    spanPrioridad.className = `etiqueta-prioridad prioridad-${tarea.prioridad}`;
    spanPrioridad.textContent = tarea.prioridad;

    const spanTexto = document.createElement("span");
    spanTexto.className = "tarea-texto";
    spanTexto.textContent = tarea.texto;

    divInfo.appendChild(spanPrioridad);
    divInfo.appendChild(spanTexto);

    // Botones derechos (Completar y Eliminar)
    const divAcciones = document.createElement("div");
    divAcciones.className = "acciones";

    const btnCompletar = document.createElement("button");
    btnCompletar.className = "btn-completar";
    btnCompletar.textContent = tarea.completada ? "Deshacer" : "Completar";
    btnCompletar.addEventListener("click", () => {
      tarea.completada = !tarea.completada;
      renderizarTareas();
    });

    // Reto extra: botón Eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btn-eliminar";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", () => {
      tareas = tareas.filter((t) => t.id !== tarea.id);
      renderizarTareas();
    });

    divAcciones.appendChild(btnCompletar);
    divAcciones.appendChild(btnEliminar);

    li.appendChild(divInfo);
    li.appendChild(divAcciones);
    listaTareas.appendChild(li);
  });
}

// 4. Evento para agregar una tarea nueva
btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe el nombre de la tarea antes de agregar.";
    return;
  }

  mensajeError.textContent = "";

  const nuevaTarea = {
    id: Date.now(),
    texto: texto,
    prioridad: selectPrioridad.value,
    completada: false
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  inputTarea.focus();
  renderizarTareas();
});

// 5. Eventos para los botones de filtro (Reto extra)
botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");

    filtroActual = boton.dataset.filtro;
    renderizarTareas();
  });
});