let campoAtivo = null;

const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");

pesoInput.addEventListener("focus", () => (campoAtivo = "peso"));
alturaInput.addEventListener("focus", () => (campoAtivo = "altura"));

function permitirSomenteNumeros(event) {
  const tecla = event.key;

  if (!isNaN(tecla)) return;
  if (tecla === ".") return;
  if (tecla === "Backspace") return;
  if (tecla === "ArrowLeft") return;
  if (tecla === "ArrowRight") return;

  event.preventDefault();
}

pesoInput.addEventListener("keydown", permitirSomenteNumeros);
alturaInput.addEventListener("keydown", permitirSomenteNumeros);

const botoesIMC = document.querySelectorAll("#teclado_imc button");

botoesIMC.forEach((botao) => {
  botao.addEventListener("click", () => {
    if (!campoAtivo) return;

    const valor = botao.textContent.trim();
    const input = document.getElementById(campoAtivo);

    if (valor === "C") {
      input.value = "";
      return;
    }

    if (valor === ".") {
      if (input.value.includes(".")) return;

      if (input.value === "") {
        input.value = "0.";
      } else {
        input.value += ".";
      }
      return;
    }

    if (!isNaN(valor)) {
      input.value += valor;
    }
  });
});

function calcularIMC() {
  const peso = parseFloat(pesoInput.value);
  const altura = parseFloat(alturaInput.value);
  const resultado = document.getElementById("resultado");

  if (isNaN(peso) || isNaN(altura)) {
    resultado.innerText = "Preencha os campos corretamente!";
    return;
  }

  if (altura <= 0) {
    resultado.innerText = "Altura inválida!";
    return;
  }

  const imc = peso / (altura * altura);
  const imcFormatado = imc.toFixed(2);

  let classificacao = "";

  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 24.9) classificacao = "Peso normal";
  else if (imc < 29.9) classificacao = "Sobrepeso";
  else if (imc < 34.9) classificacao = "Obesidade grau I";
  else if (imc < 39.9) classificacao = "Obesidade grau II";
  else classificacao = "Obesidade grau III";

  resultado.innerText = `IMC: ${imcFormatado} - ${classificacao}`;
}
