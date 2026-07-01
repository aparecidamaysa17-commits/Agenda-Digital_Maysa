// Função responsável por adicionar uma nova tarefa
function adicionarTarefa() {

    // Armazena o campo de texto em uma variável
    // Evita repetir document.getElementById várias vezes
    let inputTarefa = document.getElementById("campoTarefa");

    // Pega o texto digitado e remove espaços extras
    let tarefa = inputTarefa.value.trim();

    // Verifica se o campo está vazio
    if (tarefa === "") {

        // Mostra mensagem de aviso
        alert("Digite uma tarefa!");

        // Retorna o cursor para o campo
        inputTarefa.focus();

        return;
    }

    // Seleciona a lista onde as tarefas serão adicionadas
    let lista = document.getElementById("listaTarefas");

    // Cria um novo item da lista
    let item = document.createElement("li");

    // Adiciona o texto da tarefa
    item.textContent = "✓ " + tarefa;

    // Evento de clique na tarefa
    item.addEventListener("click", function () {

        // Se a tarefa já estiver concluída
        if (item.style.textDecoration === "line-through") {

            // Volta ao estado normal
            item.style.textDecoration = "none";

            // Volta a opacidade normal
            item.style.opacity = "1";

        } else {

            // Marca como concluída
            item.style.textDecoration = "line-through";

            // Deixa mais transparente
            item.style.opacity = "0.6";
        }

    });

    // Adiciona a tarefa na lista
    lista.appendChild(item);

    // Limpa o campo após adicionar
    inputTarefa.value = "";

    // Retorna automaticamente o cursor ao campo
    inputTarefa.focus();

    // Atualiza o contador de tarefas
    atualizarContador();
}

// Função responsável por atualizar o contador
function atualizarContador() {

    // Conta quantas tarefas existem na lista
    let total = document.querySelectorAll("#listaTarefas li").length;

    // Exibe a quantidade de tarefas
    document.getElementById("contador").textContent =
        "Total de tarefas: " + total;
}

// Função para trocar as telas
function mostrarTela(tela) {

    // Pega todas as telas
    let telas = document.querySelectorAll(".tela");

    // Esconde todas
    telas.forEach(function (item) {

        item.classList.remove("ativa");

    });

    // Mostra somente a escolhida
    document.getElementById(tela).classList.add("ativa");
}

// ALTERAR TEMA DA APLICAÇÃO
function alterarTema() {

    // Pega a opção escolhida
    let escolha = document.getElementById("tema").value;

    // Se escolher tema escuro
    if (escolha === "escuro") {

        // Adiciona a classe escuro
        document.body.classList.add("escuro");

        // Salva o tema
        localStorage.setItem("tema", "escuro");

    } else {

        // Remove a classe escuro
        document.body.classList.remove("escuro");

        // Salva o tema claro
        localStorage.setItem("tema", "claro");
    }
}

// Função executada quando a página abrir
window.onload = function () {

    // Recupera o tema salvo
    let temaSalvo = localStorage.getItem("tema");

    // Se nunca escolheu um tema
    if (temaSalvo === null) {

        localStorage.setItem("tema", "claro");

        temaSalvo = "claro";
    }

    // Aplica o tema salvo
    if (temaSalvo === "escuro") {

        document.body.classList.add("escuro");

    } else {

        document.body.classList.remove("escuro");

    }

    // Atualiza o select para mostrar o tema salvo
    document.getElementById("tema").value = temaSalvo;

    // Atualiza o contador de tarefas
    atualizarContador();

    // Exibe a tela inicial
    mostrarTela("inicio");
};