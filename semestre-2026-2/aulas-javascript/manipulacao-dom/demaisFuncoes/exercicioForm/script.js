function validarDados(event) {
  event.preventDefault();

  let erro = document.getElementById("erro");

  let nomeInput = document.getElementById("nome-completo").value;
  let emailInput = document.getElementById("email").value;

  if (nomeInput.trim() === "" || emailInput.trim() === "") {
    erro.textContent = "Campos nome ou email vazios!";
    return false;
  }

  let senha = document.getElementById("senha").value;
  if (senha.length < 4) {
    erro.textContent = "Senha Inválida. Minímo de 4 caracteres!";
    return false;
  }

  alert("Mensagem enviada com sucesso!");
}

let formulario = document.querySelector("#dados-usuario");

formulario.addEventListener("submit", (e) => validarDados(e));
