// String, number, undefined, null, boolean, symbol (ES2015) e bigint (ES2020).
const nome = 'Luiz' // string
const nome1 = "Luiz" // string
const nome2 = `Luiz` // string
const num1 = 10 // number
const num2 = 10.52 // number
let nomeAluno; // undefined -> não aponta para local nenhum na memória ou não tem valor atribuído
const sobrenomeAluno = null; // null -> não aponta para local nenhum na memória, estamos desconfigurando a variável, 
// ou seja, zerando o valor da variável.
// mas são difierentes, null é um valor atribuído, undefined é um valor não atribuído.

const aprovado = true; // boolean = true ou false (lógico) 

console.log(typeof nome, nome);
console.log(typeof nome1, nome1);
console.log(typeof nome2, nome2);
console.log(typeof num1, num1);
console.log(typeof num2, num2);
console.log(typeof nomeAluno, nomeAluno);
console.log(typeof sobrenomeAluno, sobrenomeAluno);
console.log(typeof aprovado, aprovado);

