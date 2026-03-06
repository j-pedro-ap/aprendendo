// ------------------ CALCULADORA ------------------
const display = document.getElementById("display");
const botoesCalc = document.querySelectorAll("#calc #botoes button");
const botaoIgual = document.querySelector("#colunaIgual button");

botoesCalc.forEach((botao) => {
  botao.addEventListener("click", () => {
    const valor = botao.textContent.trim();

    if (valor === "C") {
      display.value = "";
      return;
    }

    if (valor === ".") {
      const partes = display.value.split(/[\+\-\*\/]/);
      const ultimoNumero = partes[partes.length - 1];

      if (ultimoNumero.includes(".")) return;

      if (ultimoNumero === "") {
        display.value += "0.";
        return;
      }
    }

    const operadores = ["+", "-", "*", "/"];
    const ultimoChar = display.value.slice(-1);

    if (operadores.includes(ultimoChar) && operadores.includes(valor)) {
      return;
    }

    display.value += valor;
  });
});

botaoIgual.addEventListener("click", () => {
  try {
    display.value = Function("return " + display.value)();
  } catch {
    display.value = "Erro";
  }
});
