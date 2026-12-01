function addConteudo() {
  let divConteudo = document.getElementById("conteudo");
  let paragrafo = document.createElement("p");
  paragrafo.textContent = `testando o meu teste testador!`;

  divConteudo.appendChild(paragrafo);

  let quadrados = document.getElementById("quadrados");
  let quadradoVioleta = document.querySelector(".quadrado2");
  quadrados.removeChild(quadradoVioleta);
}
