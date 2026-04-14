/* 
valor de A deve ser B
valor de B deve ser C
valor de C deve ser A 
*/


let varA = 'A'; //B
let varB = 'B'; //C
let varC = 'C'; //A


varA = varB; // A = B
 varB = varC; // B = C
 varC = varA; // C = A
 console.log(varA, varB, varC);


/*
 Solução 1

 let varTemp;
 varTemp = varA; // varTemp = A
 varA = varB; // A = B
 varB = varC; // B = C
 varC = varTemp; // C = A
 console.log(varA, varB, varC);
*/


// Solução 2
/*
[varA, varB, varC] = [varB, varC, varA];
console.log(varA, varB, varC);
*/


