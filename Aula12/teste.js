let entrada1 = "5"; 
let entrada2 = "3";
let operacao = "+";

let n1 = parseInt(entrada1);
let n2 = parseInt(entrada2);
let resultado = null;

// 1. Validação Simplificada com && (E Lógico)
if (n1 >= 0 && n1 <= 9 && n2 >= 0 && n2 <= 9) {
    
    // 2. Lógica de Decisão (TUDO DENTRO DA VALIDAÇÃO)
    if (operacao === "+") { resultado = n1 + n2; }
    if (operacao === "-") { resultado = n1 - n2; }
    if (operacao === "*") { resultado = n1 * n2; }
    if (operacao === "/") { 
        if (n2 !== 0) { resultado = n1 / n2; }
    }

} // <--- Apenas UMA chave fecha a validação principal

// 3. Lógica de Saída (Sempre fora dos ifs de cálculo)
if (resultado !== null) {
    console.log("Sucesso! Resultado: " + resultado);
} else {
    console.log("Erro: Digite apenas números de 0 a 9 ou operação inválida.");
}