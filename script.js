const jogador = document.getElementById("jogador");
const jogo = document.getElementById("jogo");
const pontosTexto = document.getElementById("pontos");
const tempoTexto = document.getElementById("tempo");
const botao = document.getElementById("iniciar");
const mensagem = document.getElementById("mensagem");

let pontos = 0;
let tempo = 30;
let jogando = false;
let lixoAtual = null;
let intervaloTempo;
let intervaloLixo;

let jogadorX = 50;
let jogadorY = 50;

document.addEventListener("keydown", (evento) => {
    if (!jogando) return;

    const velocidade = 4;

    if (evento.key === "ArrowUp" || evento.key.toLowerCase() === "w") {
        jogadorY -= velocidade;
    }

    if (evento.key === "ArrowDown" || evento.key.toLowerCase() === "s") {
        jogadorY += velocidade;
    }

    if (evento.key === "ArrowLeft" || evento.key.toLowerCase() === "a") {
        jogadorX -= velocidade;
    }

    if (evento.key === "ArrowRight" || evento.key.toLowerCase() === "d") {
        jogadorX += velocidade;
    }

    jogadorX = Math.max(0, Math.min(94, jogadorX));
    jogadorY = Math.max(0, Math.min(88, jogadorY));

    jogador.style.left = jogadorX + "%";
    jogador.style.top = jogadorY + "%";

    verificarColisao();
});

function criarLixo() {
    if (lixoAtual) {
        lixoAtual.remove();
    }

    const lixo = document.createElement("div");
    lixo.classList.add("lixo");

    const tipos = ["🗑️", "🥤", "🍌", "📄", "🥫", "🍾"];
    lixo.textContent = tipos[Math.floor(Math.random() * tipos.length)];

    lixo.style.left = Math.random() * 90 + "%";
    lixo.style.top = Math.random() * 80 + "%";

    jogo.appendChild(lixo);
    lixoAtual = lixo;
}

function verificarColisao() {
    if (!lixoAtual) return;

    const jogadorRect = jogador.getBoundingClientRect();
    const lixoRect = lixoAtual.getBoundingClientRect();

    const colidiu =
        jogadorRect.left < lixoRect.right &&
        jogadorRect.right > lixoRect.left &&
        jogadorRect.top < lixoRect.bottom &&
        jogadorRect.bottom > lixoRect.top;

    if (colidiu) {
        pontos++;
        pontosTexto.textContent = pontos;

        lixoAtual.remove();
        lixoAtual = null;

        criarLixo();
    }
}

function iniciarJogo() {
    pontos = 0;
    tempo = 30;
    jogadorX = 50;
    jogadorY = 50;

    pontosTexto.textContent = pontos;
    tempoTexto.textContent = tempo;

    jogador.style.left = jogadorX + "%";
    jogador.style.top = jogadorY + "%";

    mensagem.textContent = "";
    botao.textContent = "Jogando...";

    jogando = true;

    criarLixo();

    clearInterval(intervaloTempo);
    clearInterval(intervaloLixo);

    intervaloTempo = setInterval(() => {
        tempo--;
        tempoTexto.textContent = tempo;

        if (tempo <= 0) {
            terminarJogo();
        }
    }, 1000);

    intervaloLixo = setInterval(() => {
        if (jogando) {
            criarLixo();
        }
    }, 5000);
}

function terminarJogo() {
    jogando = false;

    clearInterval(intervaloTempo);
    clearInterval(intervaloLixo);

    if (lixoAtual) {
        lixoAtual.remove();
        lixoAtual = null;
    }

    botao.textContent = "Jogar Novamente";

    mensagem.innerHTML =
        `🌎 Fim de jogo! Você recolheu <strong>${pontos}</strong> lixos!`;

    if (pontos >= 15) {
        mensagem.innerHTML += "<br>🏆 Você é um verdadeiro herói do planeta!";
    } else if (pontos >= 8) {
        mensagem.innerHTML += "<br>👏 Muito bem! Continue cuidando do planeta!";
    } else {
        mensagem.innerHTML += "<br>🌱 Vamos tentar recolher mais lixo na próxima!";
    }
}

botao.addEventListener("click", iniciarJogo);