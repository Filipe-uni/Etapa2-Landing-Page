document.addEventListener("DOMContentLoaded", () => {
    configurarFormulario();
    carregarClientes();
});


// 1. FORMULÁRIO

function configurarFormulario() {

    const formulario = document.querySelector("form");

    if (!formulario) return;

    const botaoEnviar = formulario.querySelector(
        'input[type="submit"], button[type="submit"]'
    );

    if (!botaoEnviar) return;

    const textoOriginal = botaoEnviar.tagName === "INPUT"
        ? botaoEnviar.value
        : botaoEnviar.textContent;

    const primeiroNome = formulario.querySelector("#pnome");
    const ultimoNome = formulario.querySelector("#unome");
    const email = formulario.querySelector("#email");

    if (primeiroNome) {
        primeiroNome.required = true;
        primeiroNome.autocomplete = "given-name";
    }

    if (ultimoNome) {
        ultimoNome.required = true;
        ultimoNome.autocomplete = "family-name";
    }

    if (email) {
        email.required = true;
        email.autocomplete = "email";
    }

    const mensagem = document.createElement("p");

    mensagem.setAttribute("role", "status");
    mensagem.setAttribute("aria-live", "polite");

    formulario.appendChild(mensagem);

    // Detecta quando o usuário tenta enviar o formulário
    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        if (botaoEnviar.disabled) return;

        botaoEnviar.disabled = true;

        if (botaoEnviar.tagName === "INPUT") {
            botaoEnviar.value = "Aguarde...";
        } else {
            botaoEnviar.textContent = "Aguarde...";
        }

        mensagem.textContent = "Processando suas informações...";

        // 'Simula' o tempo para enviar
        setTimeout(() => {

            mensagem.textContent =
                "Informações enviadas com sucesso.";

            botaoEnviar.disabled = false;

            if (botaoEnviar.tagName === "INPUT") {
                botaoEnviar.value = textoOriginal;
            } else {
                botaoEnviar.textContent = textoOriginal;
            }

            formulario.reset();

        }, 1500);

    });
}


// 2. SEÇÃO "QUEM JÁ CONFIA EM NÓS" - API EXTERNA

async function carregarClientes() {

    const secao = document.createElement("section");

    secao.id = "clientes";
    secao.setAttribute("aria-labelledby", "titulo-clientes");

    const titulo = document.createElement("h2");

    titulo.id = "titulo-clientes";
    titulo.textContent = "Quem já confia em nós";

    const lista = document.createElement("ul");

    lista.setAttribute("aria-live", "polite");

    const mensagem = document.createElement("p");

    mensagem.setAttribute("role", "status");
    mensagem.setAttribute("aria-live", "polite");

    mensagem.textContent = "Buscando clientes...";

    secao.appendChild(titulo);
    secao.appendChild(mensagem);
    secao.appendChild(lista);

    const rodape = document.querySelector("#rodape");

    if (rodape) {
        rodape.parentNode.insertBefore(secao, rodape);
    } else {
        document.body.appendChild(secao);
    }

    try {

        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível obter os clientes.");
        }

        const usuarios = await resposta.json();

        if (!Array.isArray(usuarios) || usuarios.length === 0) {
            throw new Error("Nenhum cliente foi encontrado.");
        }

        const clientesExibidos = usuarios.slice(0, 4);

        clientesExibidos.forEach((usuario) => {

            const item = document.createElement("li");

            item.textContent = usuario.name;

            lista.appendChild(item);

        });

        mensagem.remove();
    
    } catch (erro) {
    //Houve um erro?

        console.error("Erro ao carregar clientes:", erro);

        mensagem.textContent =
            "Não foi possível carregar os clientes no momento. Verifique sua conexão com a internet e tente novamente.";

        const botaoTentarNovamente = document.createElement("button");

        botaoTentarNovamente.type = "button";
        botaoTentarNovamente.textContent = "Tentar novamente";

        botaoTentarNovamente.addEventListener("click", () => {

            secao.remove();

            carregarClientes();

        });

        secao.appendChild(botaoTentarNovamente);

    }
}
