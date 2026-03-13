const tarefas = [];

const form = document.querySelector("#form-tarefa");
const input = document.querySelector("#input-tarefa");
const lista = document.querySelector("#lista-tarefas");
const mensagem = document.querySelector("#mensagem");


function validarTarefa(texto) {
    if (texto.trim() === "") {
        mensagem.textContent = "A tarefa não pode estar vazia.";
        return false;
    }

    mensagem.textContent = "";
    return true;
}


function excluirTarefa(index) {
    tarefas.splice(index, 1);
    renderTarefas();
}


function editarTarefa(index) {
    const novaTarefa = prompt("Editar tarefa:", tarefas[index]);

    if (!validarTarefa(novaTarefa)) {
        return;
    }

    tarefas[index] = novaTarefa;
    renderTarefas();
}


function renderTarefas() {
    lista.innerHTML = "";

    tarefas.forEach(function(tarefa, index) {

        const li = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa;

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.onclick = function() {
            editarTarefa(index);
        };

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.onclick = function() {
            excluirTarefa(index);
        };

        li.appendChild(texto);
        li.appendChild(btnEditar);
        li.appendChild(btnExcluir);

        lista.appendChild(li);
    });
}


form.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = input.value;

    if (!validarTarefa(texto)) {
        return;
    }

    tarefas.push(texto);

    renderTarefas();

    input.value = "";
});