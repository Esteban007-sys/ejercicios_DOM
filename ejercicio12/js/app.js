// 1. Capturamos los elementos del HTML
const inputNumero = document.getElementById("input-numero");
const btnGenerar = document.getElementById("btn-generar");
const mensajeError = document.getElementById("mensaje-error");
const contenedorTabla = document.getElementById("contenedor-tabla");

// 2. Escuchamos el clic en Generar tabla
btnGenerar.addEventListener("click", () => {
  const valorTexto = inputNumero.value.trim();
  const numero = Number(valorTexto);

  // Limpiamos mensajes y tabla anterior
  mensajeError.textContent = "";
  contenedorTabla.innerHTML = "";

  // Validamos que haya escrito un número válido
  if (valorTexto === "" || isNaN(numero)) {
    mensajeError.textContent = "Por favor escribe un número válido.";
    return;
  }

  // 3. Creamos la estructura base de la <table> (Reto extra)
  const tabla = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  thead.innerHTML = `
    <tr>
      <th>Operación</th>
      <th>Resultado</th>
    </tr>
  `;

  // 4. Ciclo del 1 al 10 para crear cada fila <tr>
  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("tr");

    const celdaOperacion = document.createElement("td");
    celdaOperacion.textContent = `${numero} × ${i}`;

    const celdaResultado = document.createElement("td");
    celdaResultado.textContent = numero * i;

    fila.appendChild(celdaOperacion);
    fila.appendChild(celdaResultado);
    tbody.appendChild(fila);
  }

  // 5. Ensamblamos la tabla y la insertamos en el contenedor
  tabla.appendChild(thead);
  tabla.appendChild(tbody);
  contenedorTabla.appendChild(tabla);
});