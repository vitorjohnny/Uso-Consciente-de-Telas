//Requisição
const idade = document.querySelector(".input-idade").value;
const horas = document.querySelector(".input-horas").value;


//Processamento
let horaMax;
if (idade < 2){
    horaMax = 0;
} else if(idade >= 2 && idade < 5){
    horaMax = 1;
} else if(idade >= 5 && idade < 10){
    horaMax = 2;
} else if(idade >= 10 && idade < 18){
    horaMax = 3;
} else{
    horaMax = 4;
}

const indice = horas / horaMax;
if(indice <= 1){
    console.log("Uso consciente");
    console.log("parabens, você está usando concientemente as telas");
} else if(indice > 1 && indice <= 1.5){
    console.log("Uso moderado");
    console.log("Você precisa diminuir o uso de telas");
} else{
    console.log("Uso excessivo");
    console.log("Você precisa diminuir urgentemente o uso de telas")
}

//saida












//Tabela ref
/*
Menores de 2 anos: Evitar exposição, mesmo passiva (televisão ao fundo).
2 a 5 anos: Máximo de 1 hora por dia, com supervisão de adultos.
6 a 10 anos: Limite de 1 a 2 horas por dia.
11 a 18 anos: Limite de 2 a 3 horas por dia.
acima de 18: 4 horas

*/