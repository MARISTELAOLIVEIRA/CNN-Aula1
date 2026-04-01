document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("grid");
    let pixels = [];

    // criar grid
    for (let i = 0; i < 25; i++) {
        let div = document.createElement("div");
        div.className = "pixel";

        div.addEventListener("click", () => {
            div.classList.toggle("active");
        });

        grid.appendChild(div);
        pixels.push(div);
    }

    window.limpar = function () {
        pixels.forEach(p => p.classList.remove("active", "highlight"));
        document.getElementById("resultado").innerText = "";
    };

    window.aplicarFiltro = function () {

        // limpa highlights anteriores
        pixels.forEach(p => p.classList.remove("highlight"));

        let score = 0;

        // pega os primeiros 3x3 pixels
        let indices = [0,1,2,5,6,7,10,11,12];

        indices.forEach(i => {
            pixels[i].classList.add("highlight");

            if (pixels[i].classList.contains("active")) {
                score++;
            }
        });

        let resultado = document.getElementById("resultado");

        if (score >= 5) {
            resultado.innerText = "🧠 Forte padrão detectado!";
        } else if (score >= 3) {
            resultado.innerText = "🤔 Padrão moderado...";
        } else {
            resultado.innerText = "❌ Padrão fraco";
        }
    };

});
document.getElementById("escolha").style.display = "block";

function responderNumero(num) {

    let resultado = document.getElementById("resultado");

    resultado.innerText += `\n👉 Você escolheu: ${num}`;

    // resposta simples baseada no padrão
    if (num == 1) {
        resultado.innerText += "\n🧠 Parece coerente com padrão vertical!";
    } else {
        resultado.innerText += "\n🤔 Talvez não seja o melhor padrão...";
    }
}