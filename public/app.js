const lista = document.getElementById("lista");
const form = document.getElementById("form");
const input = document.getElementById("titulo");

async function carregar() {
  const res = await fetch("/tasks");
  const tarefas = await res.json();
  lista.innerHTML = "";

  for (const t of tarefas) {
    const li = document.createElement("li");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = t.done;
    check.onchange = () => atualizar(t.id, check.checked);

    const texto = document.createElement("span");
    texto.textContent = t.title;
    if (t.done) texto.style.textDecoration = "line-through";

    const apagarBtn = document.createElement("button");
    apagarBtn.textContent = "Apagar";
    apagarBtn.onclick = () => apagar(t.id);

    li.append(check, texto, apagarBtn);
    lista.append(li);
  }
}

async function criar(title) {
  await fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  carregar();
}

async function atualizar(id, done) {
  await fetch(`/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  carregar();
}

async function apagar(id) {
  await fetch(`/tasks/${id}`, { method: "DELETE" });
  carregar();
}

form.onsubmit = (e) => {
  e.preventDefault();
  const titulo = input.value.trim();
  if (!titulo) return;
  criar(titulo);
  input.value = "";
};

carregar();