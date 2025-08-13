/* Grade(NOTA)
    Checar se a NOTA for maior que a nota de corte -> Passou
    Se não -> Reprovado
 */

/* Declaração de Variáveis */
let nota_de_corte = 6.0;
let nota_do_aluno;

/* Entrada de dados (definir nota do aluno) */
nota_do_aluno = 7;

/* Comparação */
if(nota_do_aluno<nota_de_corte){
    console.log("Reprovado.");
}
if(nota_do_aluno>=nota_de_corte){
    console.log("Aprovado!");
}
console.log("Nota: %d",nota_do_aluno);