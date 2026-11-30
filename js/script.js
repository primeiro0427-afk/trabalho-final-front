// MENU DO CELULAR
const botaoMenu = document.getElementById("botaoMenu"); // pega o botão dos três risquinhos pelo id
const menu = document.getElementById("menu"); // pega o menu pelo id

botaoMenu.addEventListener("click", function () { // fica esperando o clique no botão
    menu.classList.toggle("aberto"); // se não tem a classe aberto ele coloca, se tem ele tira
}); // fecha o clique do botão

menu.addEventListener("click", function () { // clique em qualquer link de dentro do menu
    menu.classList.remove("aberto"); // fecha o menu, porque a página não recarrega
}); // fecha o clique do menu

// FORMULÁRIO
const formContato = document.getElementById("formContato"); // pega o formulário
const inputNome = document.getElementById("inputNome"); // campo do nome
const inputEmail = document.getElementById("inputEmail"); // campo do e-mail
const inputWhats = document.getElementById("inputWhats"); // campo do WhatsApp
const inputMensagem = document.getElementById("inputMensagem"); // campo da mensagem
const resultado = document.getElementById("resultado"); // parágrafo onde aparece o aviso

// BOTÕES DOS PLANOS
const botoesPlano = document.querySelectorAll(".botao_plano"); // pega todos os botões que têm essa classe

botoesPlano.forEach(function (botao) { // passa por cada um dos botões
    botao.addEventListener("click", function () { // quando clicar nesse botão
        inputMensagem.value = "Olá! Tenho interesse no plano " + botao.dataset.plano + "."; // lê o data-plano e escreve a mensagem
    }); // fecha o clique
}); // fecha o forEach

inputWhats.addEventListener("input", function () { // roda toda vez que digita no WhatsApp
    inputWhats.value = inputWhats.value.replace(/\D/g, "").slice(0, 11); // apaga o que não é número e corta em 11
}); // fecha o input do WhatsApp

formContato.addEventListener("submit", function (evento) { // roda quando tenta enviar o formulário
    evento.preventDefault(); // segura o envio, senão a página recarrega

    const nome = inputNome.value.trim(); // pega o nome sem espaço sobrando
    const email = inputEmail.value.trim(); // pega o e-mail sem espaço sobrando
    const whats = inputWhats.value; // pega o número

    resultado.classList.remove("sucesso"); // tira o verde de um envio anterior

    if (nome === "") { // nome vazio?
        resultado.textContent = "Preencha o seu nome."; // mostra o erro do nome
    } else if (!/^\S+@\S+\.\S+$/.test(email)) { // e-mail sem o formato texto@texto.texto?
        resultado.textContent = "Digite um e-mail válido."; // mostra o erro do e-mail
    } else if (whats.length < 10) { // número com menos de 10 dígitos?
        resultado.textContent = "Digite o WhatsApp com DDD."; // mostra o erro do telefone
    } else { // passou em tudo
        resultado.textContent = "Tudo certo, " + nome + "! Dados validados (envio simulado)."; // avisa que deu bom
        resultado.classList.add("sucesso"); // deixa o aviso verde
        formContato.reset(); // limpa os campos
    } // fecha as validações
}); // fecha o envio
