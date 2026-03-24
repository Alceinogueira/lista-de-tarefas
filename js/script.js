//SELECIONAR ELEMENTOS DO HTML
const form = document.querySelector("#form-tarefa");
const tituloInput = document.querySelector("#titulo");
const descricaoInput = document.querySelector("#descricao");
const prioridadeInput = document.querySelector("#prioridade");
const lista = document.querySelector("#lista-tarefas");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const buscaInput = document.querySelector("#busca");
const li = document.createElement("li");

let tarefas = [];

//CARREGA TAREFAS SALVAS QUANDO A PAGINA É ABERTA
window.addEventListener("load", () => {
    const dados = localStorage.getItem("tarefas");
    if (dados) {
        tarefas = JSON.parse(dados);
        renderizarTarefas();
      }
});

//SALVA TAREFAS NO NAVEGADOR(LOCALSTORAGE)
function salvarTarefas(){
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = tituloInput.value;
  const descricao = descricaoInput.value;
  const prioridade = prioridadeInput.value;

 if (titulo === "" || descricao === "") {
    alert("Preencha todos os campos!");
    return;
  }

//CRIA OBJETO DA TAREFA 
  const novaTarefa = {
    id: Date.now(),
    titulo,
    descricao,
    prioridade,
    status: "Pendente"
  };

  tarefas.push(novaTarefa);

  salvarTarefas();
  renderizarTarefas();

  form.reset();
});

//BUSCA EM TEMPO REAL 
buscaInput.addEventListener("input", () => {
  renderizarTarefas();
});

function excluirTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);

  salvarTarefas();
  renderizarTarefas();
}

function concluirTarefa(id) {
  tarefas = tarefas.map((tarefa) => {
    if (tarefa.id === id) {
      return {
        ...tarefa,
        status: "Concluída"
      };
    }
    return tarefa;
  });

  salvarTarefas();
  renderizarTarefas();
}

function renderizarTarefas() {

    lista.innerHTML = "";

    if (tarefas.length === 0) {
      mensagemVazia.style.display = "block";
      return;
    }

    mensagemVazia.style.display = "none";

    const termo = buscaInput.value.toLowerCase();

    tarefas
      .filter((tarefa) =>
        tarefa.titulo.toLowerCase().includes(termo)
      )
      .forEach((tarefa) => {

        const li = document.createElement("li");
        li.innerHTML = `
          <strong>${tarefa.titulo}</strong><br>
          ${tarefa.descricao}<br>
          Prioridade: ${tarefa.prioridade}<br>
          Status: ${tarefa.status}
          <button onclick="concluirTarefa(${tarefa.id})">Concluir</button>
          <button onclick="excluirTarefa(${tarefa.id})">Excluir</button>
        `;

        lista.appendChild(li);
      });
}