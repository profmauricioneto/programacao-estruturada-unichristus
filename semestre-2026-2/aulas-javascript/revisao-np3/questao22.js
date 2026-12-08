const prompt = require("prompt-sync")();

const cardapio = [
  { id: 1, nome: "X-Burguer", preco: 32.0, categoria: "lanches" },
  { id: 2, nome: "Batata Frita", preco: 14.0, categoria: "acompanhamentos" },
  { id: 3, nome: "Suco de Uva", preco: 10.0, categoria: "bebidas" },
  { id: 4, nome: "Coca-Cola", preco: 8.0, categoria: "bebidas" },
  { id: 5, nome: "Pudim", preco: 12.0, categoria: "sobremesas" },
  { id: 6, nome: "Brownie", preco: 15.0, categoria: "sobremesas" },
  { id: 7, nome: "Frango Grelhado", preco: 38.0, categoria: "lanches" },
];

let carrinho = [];

function addPedidoAoCarrinho(id) {
  let pedido = cardapio.find((p) => p.id === id);
  if (!pedido) {
    console.log(`Pedido ${id} não existe no cardapio`);
  } else {
    carrinho.push(pedido);
  }
}

function mostrarCarrinho() {
  if (carrinho.length === 0) {
    console.log(`Carrinho vazio!`);
  } else {
    carrinho.forEach((p) => {
      console.log(
        `Nome: ${p.nome} - Preço: ${p.preco} - Categoria: ${p.categoria}`,
      );
    });
  }
}

function mostrarCardapio() {
  if (cardapio.length === 0) {
    console.log(`Cardápio vazio!`);
  } else {
    cardapio.forEach((p) => {
      console.log(
        `ID: ${p.id} - Nome: ${p.nome} - Preço: ${p.preco} - Categoria: ${p.categoria}`,
      );
    });
  }
}

function calcularTotalCarrinho() {
  let total = carrinho.reduce((acc, p) => {
    return acc + p.preco;
  }, 0);
  return total;
}

function main() {
  let opcao = 0;
  do {
    console.log(
      `[1] - Adicionar pedido ao carrinho \n [2] - mostrar pedidos do carrinho \n [3] - mostrar cardápio \n [4] - Calcular Preço do Carrinho \n[5] - Sair`,
    );
    opcao = parseInt(prompt("Qual operação deseja?"));
    if (opcao === 1) {
      let id = parseInt(prompt("Qual id do pedido?"));
      addPedidoAoCarrinho(id);
    } else if (opcao === 2) {
      mostrarCarrinho();
    } else if (opcao === 3) {
      mostrarCardapio();
    } else if (opcao === 4) {
      let totalPagar = calcularTotalCarrinho();
      console.log(`Total a pagar = ${totalPagar}`);
    } else if (opcao === 5) {
      console.log(`Fim de execução!`);
    } else {
      console.log("Opção inválida!");
    }
  } while (opcao != 5);
}

main();
