// lista de tarefas
let tarefas = [];


function adicionarTarefa() {
  const nome = document.getElementById("nome").value.trim();
  const horas = parseFloat(document.getElementById("horas").value);
  const valorHora = parseFloat(document.getElementById("valorHora").value);
  const urgencia = document.getElementById("urgencia").value;

  if (!nome || isNaN(horas) || isNaN(valorHora)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  let adicional = 0;
  let textoUrgencia = "Sem urgência";

  if (urgencia === "urgente") {
    adicional = 0.2;
    textoUrgencia = "Urgente (+20%)";
  } 
  else if (urgencia === "muito") {
    adicional = 0.5;
    textoUrgencia = "Muito urgente (+50%)";
  }

  const valorBase = horas * valorHora;
  const total = valorBase + (valorBase * adicional);

  tarefas.push({
    nome,
    horas,
    total,
    textoUrgencia
  });

  atualizarLista();
  atualizarTotal();

  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";
}


function atualizarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const item = document.createElement("div");
    item.classList.add("tarefa");

    item.innerHTML = `
      <span>
        ${tarefa.nome} - ${tarefa.horas}h - ${tarefa.textoUrgencia} - R$ ${tarefa.total.toFixed(2)}
      </span>
      <button class="btn-excluir" onclick="removerTarefa(${index})">
        Apagar
      </button>
    `;

    lista.appendChild(item);
  });
}


function removerTarefa(index) {
  tarefas.splice(index, 1);
  atualizarLista();
  atualizarTotal();
}


function atualizarTotal() {
  let soma = 0;
  tarefas.forEach(t => soma += t.total);
  document.getElementById("total").textContent = soma.toFixed(2);
}


function mostrarOrcamento() {
  const div = document.getElementById("orcamento");
  const lista = document.getElementById("listaOrcamento");

  lista.innerHTML = "";

  tarefas.forEach(tarefa => {
    const item = document.createElement("p");
    item.textContent = `${tarefa.nome} - ${tarefa.horas}h - ${tarefa.textoUrgencia} - R$ ${tarefa.total.toFixed(2)}`;
    lista.appendChild(item);
  });

  document.getElementById("totalOrcamento").textContent =
    document.getElementById("total").textContent;

  div.style.display = "block";
}