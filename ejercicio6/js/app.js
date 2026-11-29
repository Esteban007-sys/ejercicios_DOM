// 1. Capturamos los elementos del HTML
const inputPeso = document.getElementById("peso");
const inputEstatura = document.getElementById("estatura");
const btnCalcular = document.getElementById("btn-calcular");
const resultado = document.getElementById("resultado");

// 2. Escuchamos el clic en el botón
btnCalcular.addEventListener("click", () => {
  // Convertimos los valores de texto a número decimal
  const peso = parseFloat(inputPeso.value);
  const estatura = parseFloat(inputEstatura.value);

  // Limpiamos clases de color anteriores
  resultado.classList.remove("bajo-peso", "normal", "sobrepeso", "obesidad", "error");

  // 3. Validaciones: revisamos qué dato falta o es inválido
  if (isNaN(peso) || peso <= 0) {
    resultado.textContent = "Por favor ingresa un peso válido en kilogramos.";
    resultado.classList.add("error");
    return;
  }

  if (isNaN(estatura) || estatura <= 0) {
    resultado.textContent = "Por favor ingresa una estatura válida en metros (ej: 1.75).";
    resultado.classList.add("error");
    return;
  }

  // 4. Cálculo del IMC
  const imc = peso / (estatura * estatura);
  const imcRedondeado = imc.toFixed(2);

  // 5. Reto extra: evaluamos el rango y asignamos color
  let categoria = "";

  if (imc < 18.5) {
    categoria = "Bajo peso";
    resultado.classList.add("bajo-peso");
  } else if (imc < 25) {
    categoria = "Peso normal";
    resultado.classList.add("normal");
  } else if (imc < 30) {
    categoria = "Sobrepeso";
    resultado.classList.add("sobrepeso");
  } else {
    categoria = "Obesidad";
    resultado.classList.add("obesidad");
  }

  resultado.textContent = `Tu IMC es ${imcRedondeado} (${categoria})`;
});