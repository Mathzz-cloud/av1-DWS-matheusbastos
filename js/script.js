
const tarefas = [];


const form = document.querySelector("#form-tarefa");
const input = document.querySelector("#input-tarefa");
const lista = document.querySelector("#lista-tarefas");
const mensagem = document.querySelector("#mensagem");

// Função para validar tarefa
function validarTarefa(texto) {
    if (texto.trim() === "") {
        mensagem.textContent = "A tarefa não pode estar vazia.";
        return false;
    }

    mensagem.textContent = "";
    return true;
}


function renderTarefas() {
    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {
        const li = document.createElement("li");
        li.textContent = tarefa;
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