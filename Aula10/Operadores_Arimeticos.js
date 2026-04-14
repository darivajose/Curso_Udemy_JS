
// Operadores Aritméticos: 

// + adição, : Faz Adição e Concatenação.
const num1 = 10;
const num2 = 5;
console.log(num1 + num2); // 15

//Concatenação.
const str1 = 'Olá';
const str2 = 'Mundo';
const ano = 2024;
concatenação = str1 + ' ' + str2 + ' ' + ano;
console.log(str1 + ' ' + str2 + ' ' + ano); // Olá Mundo 2024
console.log(str1 + ' ' + str2); // Olá Mundo
console.log(concatenação); // Olá Mundo 2024

// - subtração, 
const num3 = 20;
const num4 = 8;
console.log(num3 - num4); // 12

// * multiplicação, 
const num5 = 6;
const num6 = 7;
console.log(num5 * num6); // 42

// / divisão, 
const num7 = 15;
const num8 = 3;
console.log(num7 / num8); // 5

// % módulo, Resto da divisão,
const num9 = 17;
const num10 = 5;
console.log(num9 % num10); // 2

// ** potência
const num11 = 2;
const num12 = 3;
console.log(num11 ** num12); // 8]

// Precedência dos operadores:
const resultado1 = 10 + 5 * 2; // 20
const resultado2 = (10 + 5) * 2; // 30

// 1. Parênteses () multiplicação, divisão e módulo
const resultadoDaEquacao = (10 + 5) * 2; // 30


// 2. Incremento++ e decremento--
let contador = 0;
contador++; // contador = contador + 1
console.log(contador); // 1
// decremento
contador = 5;
contador--; // contador = contador - 1
console.log(contador); // 4

// 3. Negação lógica !  
const verdadeiro = true;
const falso = false;
console.log(!verdadeiro); // false
console.log(!falso); // true    

// operadores de atribuição: =, +=, -=, *=, /=, %=, **= 
let valor = 10;
valor += 5; // valor = valor + 5
console.log(valor); // 15

valor -= 3; // valor = valor - 3
console.log(valor); // 12

valor *= 2; // valor = valor * 2
console.log(valor); // 24

valor /= 4; // valor = valor / 4
console.log(valor); // 6

valor %= 4; // valor = valor % 4
console.log(valor); // 2

valor **= 3; // valor = valor ** 3
console.log(valor); // 8    

// Nan = Not a Number (Não é um número)
console.log(10 / 'a'); // NaN
console.log(10 * 'a'); // NaN
console.log(10 - 'a'); // NaN
console.log(10 + 'a'); // 10a (concatenação, pois um dos operandos é string)    

// NaN - not a number, parsetInt, parseFloat, Number
console.log(parseInt('10'));    
console.log(parseFloat('10.5'));
console.log(Number('10'));    
console.log(Number('10.5'));

// operador and

let idade = 18
let vistoVerificado = true
let resultado = idade >= 18 && vistoVerificado === true


console.log(resultado)

