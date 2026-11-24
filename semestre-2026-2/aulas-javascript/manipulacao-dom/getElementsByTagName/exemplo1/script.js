function alterarTexto() {
  let textos = document.getElementsByTagName("p");
  console.log(textos);
  for (let i = 0; i < textos.length; i++) {
    textos[i].textContent = "texto alterado";
  }
}
