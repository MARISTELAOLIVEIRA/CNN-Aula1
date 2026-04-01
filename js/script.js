const canvas = document.getElementById("canvas");

if (canvas) {
    for (let i = 0; i < 25; i++) {
        let div = document.createElement("div");
        div.className = "pixel";
        div.onclick = () => {
            div.classList.toggle("active");
        };
        canvas.appendChild(div);
    }
}

function analisar() {
    const pixels = document.querySelectorAll(".pixel");

    let soma = 0;

    pixels.forEach(p => {
        if (p.classList.contains("active")) soma++;
    });

    let resultado = document.getElementById("resultado");

    if (soma > 8) {
        resultado.innerText = "🔢 Parece um número!";
    } else {
        resultado.innerText = "🤔 Difícil reconhecer...";
    }
}