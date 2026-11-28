function registrarPedido() {
  let nome = document.getElementById("cliente").value;
  let numeroPedido = parseInt(document.getElementById("pedido").value);

  if (nome === "" || !numeroPedido) {
    alert("Campos obrigatórios vazios!");
  } else {
    let mensagem = document.getElementById("mensagem");
    mensagem.textContent = `Cliente: ${nome} - Pedido ${numeroPedido}`;
  }

  let h3 = document.getElementsByTagName("h3");
  for (let i = 0; i < h3.length; i++) {
    h3[i].style.color = "red";
  }

  let emPreparo = document.getElementsByClassName("preparo");
  for (let i = 0; i < emPreparo.length; i++) {
    emPreparo[i].style.color = "orange";
    emPreparo[i].textContent = emPreparo[i].textContent + " (Em preparo)";
  }

  // let alerta = document.querySelector(".alerta");
  // alerta.style.backgroundColor = "yellow";
  // alerta.style.color = "black";
  // alerta.style.border = "1px solid orange";

  let alertas = document.querySelectorAll(".alerta");
  for (let i = 0; i < alertas.length; i++) {
    alertas[i].style.backgroundColor = "yellow";
    alertas[i].style.color = "black";
    alertas[i].style.border = "1px solid orange";
  }
}
