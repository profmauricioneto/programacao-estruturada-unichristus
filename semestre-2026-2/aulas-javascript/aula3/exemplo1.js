let aluno = {
  nome: "Ana",
  matricula: "2026001",
  notas: { matematica: [8, 7, 9, 8], portugues: [7, 8, 8, 9] },
};

console.log(typeof aluno);

let alunoJSON = JSON.stringify(aluno);
console.log(alunoJSON);
console.log(typeof alunoJSON);

let alunoObj = JSON.parse(alunoJSON);
console.log(alunoObj);
console.log(typeof alunoObj);

let schedule = `{
"meetups": [
 { "title": "Conference 1", "date": "2017-11-30T12:00:00.000Z" },
 { "title": "Conference 2", "date": "2017-04-18T12:00:00.000Z" }
]
}`;
schedule = JSON.parse(schedule, function (key, value) {
  if (key == "date") return new Date(value);
  return value;
});
console.log("Date: " + schedule.meetups[1].date.getFullYear());
