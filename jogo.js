// Gerar número aleatório
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Definir número máximo de tentativas
let tentativasMaximas = 10;
let tentativasRestantes = tentativasMaximas;

// Selecionar elementos do HTML
const input = document.getElementById("palpite");
const botao = document.getElementById("botaoChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Atualizar tentativas na tela
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

// Evento de clique no botão
botao.addEventListener("click", function () {
    const palpite = Number(input.value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Por favor, digite um número válido entre 1 e 100.";
        return;
    }

    // Decrementar tentativas
    tentativasRestantes--;

    // Comparar com número secreto
    if (palpite === numeroSecreto) {
        mensagem.textContent = "Você Acertou!";
        botao.disabled = true;
        input.disabled = true;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior";
    } else {
        mensagem.textContent = "O número secreto é menor";
    }
    // Atualizar tentativas restantes
    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Verificar se perdeu
    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        mensagem.textContent = `Você perdeu! O número era ${numeroSecreto}`;
        botao.disabled = true;
        input.disabled = true;
    }

    // Limpar input
    input.value = "";
});