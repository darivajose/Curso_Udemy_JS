// não podemos criar variáveis com palavras reservadas
// variáveis precisam ter nomes significativos
// não pode começar o nome de uma variável com um número
// não podem conter espaços ou traços
// case-sensitive, sensíveis a maiúsculas e minúsculas
// utlizamos camelCase para nomear variáveis em JavaScript
//NÃO UTILIZAR VAR, UTILIZE LET OU CONST PARA DECLARAR VARIÁVEIS+

let nome = 'João';
nome = 'Maria'; // reatribuindo o valor da variável nome

console.log(nome, 'nasceu em 1984'); 
console.log('Em 2000', nome, 'conheceu Maria'); 
console.log(nome, 'casou-se com Maria em 2012');
console.log(nome, 'e maria tiveram um filho em 2015');
console.log('O filho de', nome, 'e Maria se chama Eduardo');

let nome1; // declarando a variável nome1 sem atribuir um valor, o valor padrão será undefined
nome1 = 'Carlos'; // inicializando a variável nome1 com o valor 'Carlos'



console.log(nome1); // 'Carlos', pois a variável nome1 foi declarada e inicializada

// não podemos declarar variaveis com palavras reservadas, como let, const, var, if, else, etc.
//let if;   
// variáveis precisam ter nomes significativos, como nome, idade, etc.
//let nome;
let idade;
// não pode começar o nome de uma variável com um número, como 1nome, 2nome, etc.
//let 1nome;
// não podem conter espaços ou traços, como nome completo, nome-completo, etc.

// case-sensitive, sensíveis a maiúsculas e minúsculas, como nome e Nome são variáveis diferentes
//let nome = 'João';
let Nome = 'Maria';
// utlizamos camelCase para nomear variáveis em JavaScript, como nomeCompleto, idadePessoa, etc.
let nomeCompleto = 'João Silva';
let idadePessoa = 30;

/*1. Tradução Literal
Do inglês, let significa "deixe" ou "permitir".

No contexto de programação, ela vem da expressão matemática "Let x be 5" (Seja x igual a 5 / Deixe x ser 5). 
É uma forma de declarar que, a partir daquele momento, um nome representa um valor específico.*/


