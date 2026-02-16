const readline = require ("readline-sync");

let nome = readline.question("Digite seu nome:");
let idade = readline.question("Digite sua idade");
let peso = readline.question("Digite seu peso");
let altura = readline.question("Digite sua altura");

let imc = peso / (altura * altura);

console.log("/n--- RESULTADO ---/N");
console.log("nome:", nome);
console.log("idade:", idade);
console.log("peso:", peso);
console.log("altura: ", altura);
console.log("IMC: ", imc .toFixed(2));

if (idade <= 18) {
    console.log("Maior de idade")
  }  else {
    console.log("Menor de idade")

    }

    if (imc < 18.5) {
        console.log("Classificação: Abaixo do peso")
        }
        else if (imc < 25) {
            console.log("Classificação: Peso ideal")
        }
        else if (imc < 30) {
            console.log("Classificação:  Sobrepeso")
         } else {
                console.log("Classificação: Obesidade")


if (idade > 18) {
    console.log("Voto obrigatório")
} else if (idade < 16) 
    console.log("Voto nao permitido")

}
