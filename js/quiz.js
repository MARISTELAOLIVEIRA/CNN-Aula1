let nomeAluno = "";
let indice = 0;
let pontuacao = 0;

const perguntas = [

    {
        pergunta: "O que uma CNN analisa?",
        respostas: [
            {texto: "Padrões", correta: true},
            {texto: "Texto", correta: false},
            {texto: "Áudio", correta: false}
        ]
    },

    {
        pergunta: "O que é um pixel?",
        respostas: [
            {texto: "Unidade da imagem", correta: true},
            {texto: "Código fonte", correta: false},
            {texto: "Algoritmo", correta: false}
        ]
    },

    {
        pergunta: "A convolução serve para:",
        respostas: [
            {texto: "Detectar padrões", correta: true},
            {texto: "Apagar imagem", correta: false},
            {texto: "Reduzir resolução", correta: false}
        ]
    },

    {
        pergunta: "O pooling faz:",
        respostas: [
            {texto: "Reduz informação", correta: true},
            {texto: "Aumenta dados", correta: false},
            {texto: "Treina rede", correta: false}
        ]
    },

    {
        pergunta: "O Softmax retorna:",
        respostas: [
            {texto: "Probabilidades", correta: true},
            {texto: "Imagem", correta: false},
            {texto: "Código", correta: false}
        ]
    },

    // 🔥 NOVAS QUESTÕES

    {
        pergunta: "O que a camada Flatten faz?",
        respostas: [
            {texto: "Transforma em vetor", correta: true},
            {texto: "Apaga dados", correta: false},
            {texto: "Cria imagem", correta: false}
        ]
    },

    {
        pergunta: "O Dense é responsável por:",
        respostas: [
            {texto: "Aprender padrões complexos", correta: true},
            {texto: "Mostrar imagem", correta: false},
            {texto: "Reduzir pixels", correta: false}
        ]
    },

    {
        pergunta: "Uma CNN é mais usada para:",
        respostas: [
            {texto: "Reconhecimento de imagens", correta: true},
            {texto: "Planilhas", correta: false},
            {texto: "Texto simples", correta: false}
        ]
    },

    {
        pergunta: "A IA aprende através de:",
        respostas: [
            {texto: "Exemplos", correta: true},
            {texto: "Sorte", correta: false},
            {texto: "Adivinhação", correta: false}
        ]
    },

    {
        pergunta: "O que melhora a precisão da IA?",
        respostas: [
            {texto: "Mais dados", correta: true},
            {texto: "Menos dados", correta: false},
            {texto: "Nada", correta: false}
        ]
    },

    {
        pergunta: "A convolução utiliza:",
        respostas: [
            {texto: "Filtros", correta: true},
            {texto: "Texto", correta: false},
            {texto: "Áudio", correta: false}
        ]
    },

    {
        pergunta: "O pooling ajuda a:",
        respostas: [
            {texto: "Reduzir complexidade", correta: true},
            {texto: "Aumentar pixels", correta: false},
            {texto: "Duplicar dados", correta: false}
        ]
    },

    {
        pergunta: "O output da IA é:",
        respostas: [
            {texto: "Probabilidade", correta: true},
            {texto: "Resposta exata sempre", correta: false},
            {texto: "Imagem nova", correta: false}
        ]
    },

    {
        pergunta: "Uma CNN aprende:",
        respostas: [
            {texto: "Padrões visuais", correta: true},
            {texto: "Palavras", correta: false},
            {texto: "Som", correta: false}
        ]
    },

    {
        pergunta: "Softmax escolhe:",
        respostas: [
            {texto: "Maior probabilidade", correta: true},
            {texto: "Valor aleatório", correta: false},
            {texto: "Menor valor", correta: false}
        ]
    }

];

// 🔥 embaralhar respostas
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function iniciarQuiz() {

    const nome = document.getElementById("nome").value;

    if (!nome) {
        alert("Digite seu nome!");
        return;
    }

    nomeAluno = nome;

    document.querySelector(".usuario").style.display = "none";
    document.getElementById("quizContainer").style.display = "block";

    carregarPergunta();
}

function carregarPergunta() {

    const q = perguntas[indice];

    document.getElementById("pergunta").innerText = q.pergunta;

    const respostasDiv = document.getElementById("respostas");
    respostasDiv.innerHTML = "";

    shuffle(q.respostas).forEach(resp => {

        let btn = document.createElement("button");
        btn.innerText = resp.texto;

        btn.onclick = () => responder(btn, resp.correta);

        respostasDiv.appendChild(btn);
    });

    document.getElementById("feedback").innerText = "";
}

function responder(botao, correta) {

    if (correta) {
        botao.style.background = "green";
        document.getElementById("feedback").innerText = "✅ Correto!";
        pontuacao++;
    } else {
        botao.style.background = "red";
        document.getElementById("feedback").innerText = "❌ Errado!";
    }

    document.querySelectorAll("#respostas button")
        .forEach(b => b.disabled = true);

    setTimeout(() => {
        indice++;

        if (indice < perguntas.length) {
            carregarPergunta();
        } else {
            finalizarQuiz();
        }
    }, 1000);
}

function finalizarQuiz() {

    document.getElementById("quizContainer").style.display = "none";
    document.getElementById("finalContainer").style.display = "block";

    document.getElementById("resultadoFinal").innerText =
        `${nomeAluno}, você fez ${pontuacao}/${perguntas.length}`;
}

function salvarResultado() {

    let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

    ranking.push({
        nome: nomeAluno,
        pontos: pontuacao
    });

    localStorage.setItem("ranking", JSON.stringify(ranking));

    alert("Resultado salvo! 🎉");
}