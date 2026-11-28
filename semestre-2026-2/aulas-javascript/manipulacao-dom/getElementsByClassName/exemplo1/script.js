function destacar() {
  let exemplos = document.getElementsByClassName("exemplo");

  for (let i = 0; i < exemplos.length; i++) {
    exemplos[i].style.border = "2px solid red";
    exemplos[i].style.borderRadius = "5px";
  }
}
