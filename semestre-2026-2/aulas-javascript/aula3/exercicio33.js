const turma = [
  {
    nome: "Ana",
    matricula: "2026001",
    notas: { matematica: [8, 7, 9, 8], portugues: [7, 8, 8, 9] },
  },
  {
    nome: "Bruno",
    matricula: "2026002",
    notas: { matematica: [5, 6, 5, 6], portugues: [6, 5, 6, 5] },
  },
  {
    nome: "Joao",
    matricula: "2026003",
    notas: { matematica: [8, 2, 4, 1], portugues: [6, 5, 8, 9] },
  },
  {
    nome: "Maria",
    matricula: "2026004",
    notas: { matematica: [5, 7, 8, 6], portugues: [2, 5, 7, 5] },
  },
  {
    nome: "Rafaela",
    matricula: "2026005",
    notas: { matematica: [5, 6, 7, 6], portugues: [6, 5, 10, 10] },
  },
];

let mediaGeral = () => {
  let mediaGeral = 0;
  for (let i = 0; i < turma.length; i++) {
    mediaAlunoPortugues = turma[i].notas.portugues.reduce((acc, atual) => {
      return acc + atual;
    }, 0);
    mediaAlunoPortugues = mediaAlunoPortugues / 4;
    console.log(
      `${turma[i].nome} - somatorio portugues = ${mediaAlunoPortugues}`,
    );
    mediaAlunoMatematica = turma[i].notas.matematica.reduce((acc, atual) => {
      return acc + atual;
    }, 0);
    mediaAlunoMatematica = mediaAlunoMatematica / 4;
    console.log(
      `${turma[i].nome} - somatorio matematica = ${mediaAlunoMatematica}`,
    );
    mediaAluno = (mediaAlunoMatematica + mediaAlunoPortugues) / 2;
    mediaGeral += mediaAluno;
    console.log(`Media Geral = ${mediaGeral}`);
  }

  mediaGeral = mediaGeral / turma.length;
  console.log(`Media Geral da Turma = ${mediaGeral}`);
};

mediaGeral();
