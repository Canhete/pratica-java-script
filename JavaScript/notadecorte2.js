/* Execute esse código numa janela do navegador!
    Se a nota for maior que 7 -> Passou
    Se a nota for maior igual a 5 e menor de 7 -> Recuperação
    Se a nota for menor que 5 -> Reprovado
*/

/* Declaração de variáveis */
let nota_do_aluno;
let nota_de_corte = 7.0;
let nota_de_limite = 5.0;

/* Criação de uma função para ser chamada toda vez que for verificar uma nota */
function verificarNota() {
    
    /* Entrada de dados */
    nota_do_aluno = prompt("Qual é a sua nota?");

    /* Comparação */
    if(nota_do_aluno>=nota_de_corte){
        alert("Aluno aprovado!");
        console.log("Aluno aprovado!");
    }
    if(nota_do_aluno>=nota_de_limite && nota_do_aluno<nota_de_corte){
        alert("Aluno de recuperação.");
        console.log("Aluno de recuperação.");
    }
    if(nota_do_aluno<nota_de_limite){
        alert("Aluno reprovado.");
        console.log("Aluno reprovado.");
    }

    /* Saída da nota no terminal */
    console.log("Nota do aluno: %d",nota_do_aluno);
}

/* Chamada da função*/
verificarNota();