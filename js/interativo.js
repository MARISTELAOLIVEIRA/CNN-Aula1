function explicar(tipo) {

    const box = document.getElementById("explicacao");

    const explicacoes = {

        imports: "Aqui carregamos as bibliotecas necessárias. TensorFlow é o cérebro da IA.",

        dados: "Carregamos o dataset MNIST, com milhares de números escritos à mão.",

        normalizacao: "Transformamos os valores de 0–255 para 0–1 para facilitar o aprendizado.",

        reshape: "A CNN precisa de um formato específico: altura, largura e canal.",

        feedback: "Aqui a IA aprende com erros dos usuários. Isso é aprendizado contínuo!",

        augmentation: "Criamos variações das imagens para simular diferentes formas de escrita.",

        cnn: "Aqui está a arquitetura da IA: ela aprende padrões simples → complexos.",

        compile: "Definimos como a IA vai aprender (otimizador, erro e métrica).",

        treino: "Aqui a IA aprende com milhares de exemplos repetidamente.",

        avaliacao: "Testamos a IA com dados que ela nunca viu.",

        salvar: "Salvamos o modelo treinado para usar no sistema."
    };

    box.innerText = explicacoes[tipo];
}