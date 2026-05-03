// TROCAR SEÇÕES
function mostrarSecao(id, elemento) {
    let secoes = document.querySelectorAll("section");
    let links = document.querySelectorAll("nav a");

// Remove a classe ativa das seções
secoes.forEach(secao => {
    secao.classList.remove("ativa")
});

// Mostra a seção clicada
document.getElementById(id).classList.add("ativa");

// Remove destaque do menu
links.forEach(link => {
    link.classList.remove("ativo")
});

// Adiconar destaque no item clicado
elemento.classList.add("ativo");
}

// Seleciona o primeiro menu 
const primeiroLink = document.querySelector("nav a");
mostrarSecao("sobre", primeiroLink);

// FORMULÁRIO
const form = document.getElementById("formContato");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos !")
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Digite um e-mail válido !")
        return;
    }

    alert("Mensagem enviada com sucesso !")

    form.reset();
});