function navegar(pagina){
    document.body.classList.remove("fade-in");
    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = pagina;
    }, 400);
}

function entrar(){
    navegar("home.html");
}

function verificarLogin(){
    const nome = document.getElementById("nome").value.trim().toLowerCase();
    const data = document.getElementById("data").value.trim();

    if(nome === "ana murieta" && data === "16042008"){
        navegar("home.html");
    } else {
        document.getElementById("erro").innerText = "Hmm... acho que não é você.";
    }
}

/* PARTÍCULAS */
function criarParticula(){
    const particula = document.createElement("div");
    particula.classList.add("particula");

    const tipos = ["✨", "🦋"];
    particula.innerHTML = tipos[Math.floor(Math.random() * tipos.length)];

    particula.style.left = Math.random() * 100 + "vw";
    particula.style.fontSize = (12 + Math.random() * 18) + "px";
    particula.style.animationDuration = (6 + Math.random() * 6) + "s";

    document.body.appendChild(particula);

    setTimeout(() => {
        particula.remove();
    }, 12000);
}

setInterval(criarParticula, 500);