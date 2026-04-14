// strings é indexada, ou seja, cada caractere tem uma posição (índice) 
// dentro da string, começando do 0.

let umaString = "Um 'texto'";
console.log(umaString[4]); // Acessando o caractere na posição 4 (índice começa em 0)

console.log(umaString.charAt(4)); 

// Métodos de string
console.log(umaString.length);  // Retorna o comprimento da string
console.log(umaString.toUpperCase()); // Converte para maiúsculas
console.log(umaString.toLowerCase()); // Converte para minúsculas
console.log(umaString.indexOf('texto')); // Retorna o índice da primeira ocorrência de 'texto'
console.log(umaString.lastIndexOf('o')); // Retorna o índice da última ocorrência de 'o'
console.log(umaString.slice(3, 8)); // Extrai uma parte da string (do índice 3 ao 7)
console.log(umaString.replace('Um', 'Outro'));



