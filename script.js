
const dicas = [

"Economize água fechando a torneira.",
"Prefira produtos locais.",
"Use lâmpadas LED.",
"Compre apenas o necessário.",
"Recicle papel, vidro e plástico.",
"Plante árvores sempre que possível."

];

function novaDica(){

const numero = Math.floor(Math.random()*dicas.length);

document.getElementById("dica").innerHTML =
dicas[numero];

}

document.getElementById("modo").onclick=function(){

document.body.classList.toggle("dark");

}
}

nav{
display:flex;
gap:20px;
}

nav a{
color:white;
text-decoration:none;
font-weight:bold;
}

button{
padding:12px 18px;
border:none;
border-radius:8px;
cursor:pointer;
background:#4CAF50;
color:white;
margin-top:10px;
transition:.3s;
}

button:hover{
background:#2e7d32;
transform:scale(1.05);
}

.hero{
padding:60px;
text-align:center;
}

.cards{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:20px;
padding:30px;
}

.card{
background:white;
padding:20px;
border-radius:12px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
transition:.3s;
}

.dark .card{
background:#333;
}

.card:hover{
transform:translateY(-10px);
}

section{
padding:40px;
text-align:center;
}

footer{
padding:20px;
background:#2e7d32;
color:white;
text-align:center;
margin-top:40px;
}

button:focus,
a:focus{
outline:3px solid yellow;
}