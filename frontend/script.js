const API = "http://localhost:8000/tarefas/";

async function criar() {
  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;

  if (!titulo.trim()) {
    alert('Por favor, insira um título para a tarefa');
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, descricao })
  });

  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";
  
  listar();
}

async function listar() {
  const res = await fetch(API);
  const tarefas = await res.json();

  const lista = document.getElementById("lista");
  
  if (tarefas.length === 0) {
    lista.innerHTML = '<div class="empty-state">Nenhuma tarefa adicionada ainda.<br>Comece criando uma nova!</div>';
    return;
  }
  
  lista.innerHTML = "";

  tarefas.forEach(t => {
    const li = document.createElement("li");
    
    if (t.status === "concluida" || t.status === "concluída") {
      li.classList.add("concluida");
    }

    li.innerHTML = `
      <strong>${t.titulo}</strong>
      <small>${t.descricao || "Sem descrição"}</small>
      <small>📅 ${formatarData(t.data_criacao)}</small>
      <span class="status-badge status-${t.status === "concluida" || t.status === "concluída" ? "concluida" : "pendente"}">
        ${t.status}
      </span>

      <div class="actions">
        <button onclick="concluir(${t.id})">✔ Concluir</button>
        <button onclick="deletar(${t.id})">🗑 Excluir</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

async function concluir(id) {
  await fetch(`${API}${id}/concluir`, {
    method: "PUT"
  });
  listar();
}

async function deletar(id) {
  if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
    await fetch(`${API}${id}`, {
      method: "DELETE"
    });
    listar();
  }
}

function formatarData(dataISO) {
  if (!dataISO) return "";
  return new Date(dataISO).toLocaleDateString("pt-BR");
}

// Permitir adicionar com Enter
document.getElementById("descricao").addEventListener("keypress", (e) => {
  if (e.key === "Enter") criar();
});

document.getElementById("titulo").addEventListener("keypress", (e) => {
  if (e.key === "Enter") criar();
});

listar();