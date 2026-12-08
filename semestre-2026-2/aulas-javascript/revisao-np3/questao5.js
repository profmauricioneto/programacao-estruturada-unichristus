function calculoDesconto(valor) {
  let desconto = 0;
  if (valor > 100 && valor <= 500) {
    desconto = 0.1;
  } else if (valor > 500) {
    desconto = 0.2;
  }

  let valorFinal = valor * (1 - desconto);
  return valorFinal;
}

console.log(calculoDesconto(50));
console.log(calculoDesconto(150));
console.log(calculoDesconto(600));
