function adicionarPresenca() {
  let nome = document.getElementById("nome-aluno").value;
  if (!nome) {
    alert("Campo nome é obrigatório!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = `${nome} - presente`;
  let buttonCancelar = document.createElement("button");
  buttonCancelar.innerHTML = "x";
  buttonCancelar.classList.add("button-cancelar");
  li.appendChild(buttonCancelar);

  let ul = document.querySelector("#lista");
  ul.appendChild(li);

  document.getElementById("nome-aluno").value = "";
}

let button = document.querySelector("button");
button.addEventListener("click", adicionarPresenca);
