/* Esse programa calcula a idade do usuário e ainda o categoriza se ele é adulto, adolescente ou criança*/

/* Declaração de variáveis */
let data_nascimento = 2000;
let ano_atual = 2025;
let idade = ano_atual - data_nascimento;

/* Comparação */
if(idade>=60){
    console.log("Você é idoso!");
}
else if(idade>=18){
    console.log("Você é adulto!");
}
else if(idade>=12 && idade<18){
    console.log("Você é adolescente!");
}
else {
    console.log("Você é uma criança!");
}
console.log("Idade: %d",idade);