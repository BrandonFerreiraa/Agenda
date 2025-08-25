// Pega os elementos
const input = document.getElementById("tarefaInput");
const addBtn = document.getElementById("addBtn");
const lista = document.getElementById("listaTarefas");

// Função para adicionar tarefa
function adicionarTarefa() {
  const texto = input.value.trim(); // tira espaços extras

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  // Cria o item <li>
  const li = document.createElement("li");
  li.textContent = texto;

  // Botão de excluir
  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "X";
  btnExcluir.onclick = () => li.remove();

  // Adiciona o botão no <li>
  li.appendChild(btnExcluir);

  // Adiciona na lista
  lista.appendChild(li);

  // Limpa o input
  input.value = "";
  input.focus();
}

// Quando clicar no botão
addBtn.addEventListener("click", adicionarTarefa);

// Quando apertar Enter
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    adicionarTarefa();
  }
});
