function mudarTitulo() {
  let titulo = document.getElementById("titulo");
  if (!titulo) {
    alert("Não foi encontrado esse elemento!");
  }
  titulo.innerText = "Titulo Alterado!";
}
