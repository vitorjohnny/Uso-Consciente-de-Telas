// console.log("olá Mundo");
// console.error("olá Mundo");

// const meuTitulo = document.querySelector(".titulo");
// const botao = document.querySelector(".botao");
// const inputTeste = document.querySelector(".input-teste");
// const container = document.querySelector(".teste-js")

// console.log(meuTitulo.textContent);

// botao.addEventListener("click", () => {
//     //tudo aq dentro executa quando botão for clicado
//     meuTitulo.textContent = inputTeste.value * 10;
//     meuTitulo.style.color = "blue";
//     meuTitulo.style.backgroundColor = "yellow";
//     container.classList.toggle("nova-classe");

// })

const verificar = document.querySelector(".verificar");
const resultado = document.querySelector(".resultado p");
const caixaResultado = document.querySelector(".resultado");
const icone = document.querySelector(".carregando i");

verificar.addEventListener("click", () => {

    const idade = document.querySelector(".input-idade").value;
    const horas = document.querySelector(".input-horas").value;

    // Reset visual
    caixaResultado.classList.remove("verde", "amarelo", "vermelho", "ativo");
    icone.className = "fa-solid fa-spinner fa-8x fa-spin";
    icone.style.color = "#64d3ff";
    resultado.textContent = "Calculando...";

    setTimeout(() => {

        //Se for vazio
        if(idade === "" || horas === ""){
            alert("Preencha todos os campos!");
            return;
        }
        //0 e 1 anos limite é 0
        if(idade < 2 && horas == 0){
            resultado.textContent = "Uso consciente! Para menores de 2 anos não é recomendado uso de telas.";
            icone.className = "fa-solid fa-circle-check fa-4x";
            icone.style.color = "green";
            caixaResultado.classList.add("verde");
            return;
        }

        let horaMax;

        if (idade < 2) {
            horaMax = 0;
        } else if (idade >= 2 && idade < 5) {
            horaMax = 1;
        } else if (idade >= 5 && idade < 10) {
            horaMax = 2;
        } else if (idade >= 10 && idade < 18) {
            horaMax = 3;
        } else {
            horaMax = 4;
        }

        //Maior que 24
        if (horas > 24) {
            alert("Horas máximas por dia são 24.");
            return;
        }
        //Menor que zero
        if (horas < 0) {
            alert("Horas minimas por dia são 0.");
            return;
        }

        if (horaMax === 0) {
            resultado.textContent = "Para menores de 2 anos não é recomendado uso de telas.";
            icone.className = "fa-solid fa-circle-xmark fa-4x";
            icone.style.color = "red";
            caixaResultado.classList.add("vermelho");
            return;
        }

        const indice = horas / horaMax;

        if (indice <= 1) {
            //Uso consciente em verde
            resultado.textContent = "Uso consciente! Parabéns";
            caixaResultado.classList.add("verde");
            icone.className = "fa-solid fa-circle-check fa-4x";
            icone.style.color = "green";
        }
        else if (indice <= 1.5) {
            //Uso moderado em amarelo
            resultado.textContent = "Uso moderado! Atenção";
            caixaResultado.classList.add("amarelo");
            icone.className = "fa-solid fa-triangle-exclamation fa-4x";
            icone.style.color = "orange";
        }
        else {
            //Uso excessivo em vermelho
            resultado.textContent = "Uso excessivo! Reduza urgentemente";
            caixaResultado.classList.add("vermelho");
            icone.className = "fa-solid fa-circle-xmark fa-4x";
            icone.style.color = "red";
        }

        //Todo esse processo leva 1000milessegundos para animação
    }, 1000);
});
