function getRandomArbitrary(min, max) {
  return Math.random() * (max - min) + min;
}

let numeroAletorio = parseInt(getRandomArbitrary(0, 100));
console.log(numeroAletorio);

function testeChute() {
  let resultado = document.querySelector("#resultado");

  let chute = parseInt(document.getElementById("chute").value);
  if (chute === numeroAletorio) {
    resultado.classList.remove("falha");
    resultado.innerHTML = `
      <h1>Conseguiu!!!</h1>
      <h2>Valor encontrado: ${numeroAletorio}</h2>
    `;
  } else {
    resultado.classList.add("falha");
    if (chute < numeroAletorio) {
      resultado.innerHTML = `
      <h1>Valor muito baixo!</h1>
      `;
    } else {
      resultado.innerHTML = `
      <h1>Valor muito alto!</h1>
      `;
    }
  }
}

let btnChutar = document.querySelector("#add-chute");
btnChutar.addEventListener("click", () => testeChute());
