const dicas = [
    "Leve uma garrafa reutilizável para reduzir o uso de plástico.",
    "Use transporte público ou bicicleta sempre que possível.",
    "Separe corretamente os materiais recicláveis.",
    "Evite desperdício de alimentos.",
    "Desligue as luzes ao sair de um ambiente.",
    "Prefira produtos sustentáveis e locais."
];

function mostrarDica() {

    const sorteio = Math.floor(Math.random() * dicas.length);

    document.getElementById("dica").textContent =
        dicas[sorteio];
}

function alternarContraste() {
    document.body.classList.toggle("alto-contraste");
}