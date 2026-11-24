function registrarPedido() {
  let nome = document.getElementById("cliente").value;
  let numeroPedido = parseInt(document.getElementById("pedido").value);

  if (nome === "" || !numeroPedido) {
    alert("Campos obrigatórios vazios!");
  } else {
    let mensagem = document.getElementById("mensagem");
    mensagem.textContent = `Cliente: ${nome} - Pedido ${numeroPedido}`;
  }
}
