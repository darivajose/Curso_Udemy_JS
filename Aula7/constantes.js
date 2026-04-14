// não podemos criar constantes com palavras reservadas.
// constantes precisam ter nomes significativos.
// não pode começar o nome de uma constante com um número.
// não podem conter espaços ou traços.
// case-sensitive, sensíveis a maiúsculas e minúsculas.
// utlizamos camelCase para nomear constantes em JavaScript.
// não pode modificar o valor de uma constante.
//NÃO UTILIZAR VAR, UTILIZE onst.

const nome = 'João';
// nome = 'Maria'; 
console.log(nome);

// String = Text | Number = Número.
const primeiroNumero = 5;
const segundoNumero = 10;
const resultado = primeiroNumero * segundoNumero;
const resultadoDuplicado = resultado * 2;
let resultadoTriplicado = resultado * 3;
resultadoTriplicado = resultadoTriplicado + 5;

console.log(resultado);
console.log(resultadoDuplicado);
console.log(resultadoTriplicado);

console.log(typeof primeiroNumero); // number
console.log(typeof nome); // string

console.log(primeiroNumero + segundoNumero); // 15


