````css
/* Reset */
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial, Helvetica, sans-serif;
}

body{
    background:#f4fdf4;
    color:#333;
    line-height:1.6;
    transition:0.4s;
}
```javascript
// Contador de árvores
let arvores = 0;

function plantar() {
    arvores++;
    document.getElementById("contador").textContent =
        `🌳 Árvores Plantadas: ${arvores}`;
}

// Listas
const desafios = [
    "Leve uma garrafa reutilizável hoje.",
    "Ande de bicicleta ou caminhe.",
    "Desligue as luzes ao sair.",
    "Separe o lixo reciclável.",
    "Evite sacolas plásticas."
];

const dicas = [
    "Economize água fechando a torneira.",
    "Prefira produtos locais.",
    "Use lâmpadas LED.",
    "Compre apenas o necessário.",
    "Recicle papel, vidro e plástico.",
    "Plante árvores sempre que possível."
];

// Função para sortear um item
function sortear(lista, id) {
    const numero = Math.floor(Math.random() * lista.length);
    document.getElementById(id).textContent = lista[numero];
}

// Botões
function novoDesafio() {
    sortear(desafios, "desafio");
}

function novaDica() {
    sortear(dicas, "dica");
}

// Modo escuro
document.addEventListener("DOMContentLoaded", () => {
    const botaoModo = document.getElementById("modo");

    if (botaoModo) {
        botaoModo.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            botaoModo.textContent = document.body.classList.contains("dark")
                ? "☀️ Modo Claro"
                : "🌙 Modo Escuro";
        });
    }
});
```

/* Cabeçalho */
header{
    background:linear-gradient(135deg,#2e7d32,#4CAF50);
    color:white;
    padding:20px 40px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    position:sticky;
    top:0;
    z-index:1000;
    box-shadow:0 3px 10px rgba(0,0,0,.2);
}

nav{
    display:flex;
    gap:20px;
}

nav a{
    color:white;
    text-decoration:none;
    font-weight:bold;
    transition:.3s;
}

nav a:hover{
    color:#c8f7c5;
}

/* Hero */
.hero{
    text-align:center;
    padding:70px 20px;
    background:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),
    url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e") center/cover;
    color:white;
}

.hero h1{
    font-size:3rem;
    margin-bottom:15px;
}

.hero p{
    font-size:1.2rem;
    margin-bottom:20px;
}

/* Botões */
button{
    padding:12px 22px;
    border:none;
    border-radius:10px;
    background:#4CAF50;```javascript
// Contador de árvores
let arvores = 0;

function plantar() {
    arvores++;
    document.getElementById("contador").textContent =
        `🌳 Árvores Plantadas: ${arvores}`;
}

// Listas
const desafios = [
    "Leve uma garrafa reutilizável hoje.",
    "Ande de bicicleta ou caminhe.",
    "Desligue as luzes ao sair.",
    "Separe o lixo reciclável.",
    "Evite sacolas plásticas."
];

const dicas = [
    "Economize água fechando a torneira.",
    "Prefira produtos locais.",
    "Use lâmpadas LED.",
    "Compre apenas o necessário.",
    "Recicle papel, vidro e plástico.",
    "Plante árvores sempre que possível."
];

// Função para sortear um item
function sortear(lista, id) {
    const numero = Math.floor(Math.random() * lista.length);
    document.getElementById(id).textContent = lista[numero];
}

// Botões
function novoDesafio() {
    sortear(desafios, "desafio");
}

function novaDica() {
    sortear(dicas, "dica");
}

// Modo escuro
document.addEventListener("DOMContentLoaded", () => {
    const botaoModo = document.getElementById("modo");

    if (botaoModo) {
        botaoModo.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            botaoModo.textContent = document.body.classList.contains("dark")
                ? "☀️ Modo Claro"
                : "🌙 Modo Escuro";
        });
    }
});
```

    color:white;
    font-size:16px;
    cursor:pointer;
    transition:.3s;
}

button:hover{
    background:#2e7d32;
    transform:translateY(-3px);
    box-shadow:0 6px 15px rgba(0,0,0,.2);
}

/* Cards */
.cards{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:25px;
    padding:40px;
}

.card{
    background:white;
    border-radius:15px;
    padding:25px;
    text-align:center;
    box-shadow:0 8px 20px rgba(0,0,0,.1);
    transition:.3s;
}

.card:hover{
    transform:translateY(-10px);
    box-shadow:0 12px 25px rgba(0,0,0,.2);
}

.card h2{
    color:#2e7d32;
    margin-bottom:15px;
}

/* Seções */
section{
    padding:50px 20px;
    text-align:center;
}

section h2{
    color:#2e7d32;
    margin-bottom:15px;
}

/* Rodapé */
footer{
    background:#2e7d32;
    color:white;
    text-align:center;
    padding:20px;
    margin-top:40px;
}

/* Modo Escuro */
.dark{
    background:#121212;
    color:#eee;
}

.dark header{
    background:#1b5e20;
}

.dark .card{
    background:#1f1f1f;
    color:white;
}

.dark button{
    background:#66bb6a;
}

.dark button:hover{
    background:#43a047;
}

.dark footer{
    background:#1b5e20;
}

/* Responsividade */
@media(max-width:768px){

header{
    flex-direction:column;
    gap:15px;
}

nav{
    flex-wrap:wrap;
    justify-content:center;
}

.hero h1{
    font-size:2.2rem;
}

.cards{
    grid-template-columns:1fr;
    padding:20px;
}

}

/* Acessibilidade */
button:focus,
a:focus{
    outline:3px solid yellow;
    outline-offset:3px;
}
````
