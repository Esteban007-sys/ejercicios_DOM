// 1. Capturamos los elementos del HTML
const textoContador = document.getElementById("numero-contador");
const btnSumar = document.getElementById("btn-sumar");
const btnReiniciar = document.getElementById("btn-reiniciar");

// 2. Variable de estado (guarda la cuenta real en memoria)
let contador = 0;

// 3. Evento para sumar
btnSumar.addEventListener("click", () => {
  contador = contador + 1; // También puedes escribir: contador++
  textoContador.textContent = contador;

  // Reto extra: si llega a 10 o más, agregamos la clase verde
  if (contador >= 10) {
    textoContador.style.color = "green";
  }
});

// 4. Evento para reiniciar
btnReiniciar.addEventListener("click", () => {
  contador = 0;
  textoContador.textContent = contador;
  
  // Quitamos el color verde para que vuelva a negro
  textoContador.classList.remove("verde");
});