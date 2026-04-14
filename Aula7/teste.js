/*Marivaldo tem 30 anoNascimento, pesa 84 kg 
tem 1.8 de altura e seu IMC é de 25.925925925925924
Marivaldo nasceu em 1994*/
const nome = 'Marivaldo';
const sobreNome = 'Silva';
const idade = 30;
const peso = 84;
const altura = 1.80;
let imc; // IMC  peso / (altura * altura)
let anoNascimento = null;
anoNascimento = 2024 - idade;
imc = peso / (altura * altura);

// como concatena texto com variáveis de forma fácil utilizando template strings (template literals) varias exemplos.
console.log(typeof anoNascimento, anoNascimento)
const frase = "Peso atual: ".concat(peso, " kg") + " e altua atual: " + altura + "m";
console.log(frase);

//Também podemos quebrar linha utilizando template strings, 
// utilizando a quebra de linha \n ou utilizando a quebra de linha dentro do template string.
console.log(`Dados do Paciente:
    - nome: ${nome}
    - idade: ${idade}
    - Ano de Nascimento: ${anoNascimento}`)

console.log(`${nome} ${sobreNome} tem ${idade} anos, pesa ${peso} kg`);
console.log(`tem ${altura} de altura e seu IMC é de ${imc}`);
console.log(`${nome} nasceu em ${anoNascimento}`);

