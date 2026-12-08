const chamados = [
  { id: 101, prioridade: "alta", status: "aberto", horas: 5 },
  { id: 102, prioridade: "baixa", status: "fechado", horas: 30 },
  { id: 103, prioridade: "media", status: "em andamento", horas: 12 },
  { id: 104, prioridade: "alta", status: "fechado", horas: 3 },
  { id: 105, prioridade: "media", status: "aberto", horas: 26 },
  { id: 106, prioridade: "alta", status: "aberto", horas: 9 },
];

function calculoTempoMedio(prioridade) {
  let result = chamados.filter((c) => c.prioridade === prioridade);

  // calculo do tempo de baixa prioridade
  let tempoPrioridade = result.reduce((acc, c) => {
    return acc + c.horas;
  }, 0);
  let tempoMedio = tempoPrioridade / result.length;
  console.log(`Tempo em ${prioridade} Prioridade: ${tempoMedio}`);
}

calculoTempoMedio("alta");
calculoTempoMedio("baixa");
calculoTempoMedio("media");

function chamadosAbertosComSLA() {
  let result = chamados
    .filter((c) => c.status === "aberto")
    .filter((c) => c.horas > 8);
  console.log(result);
}

chamadosAbertosComSLA();
// let idades = [19, 11, 14, 16, 20, 32, 42];

// let adultos = idades.filter((i) => i >= 18);
// console.log(adultos);
