# Gerenciador de tarefas

Aplicação web de tarefas com backend em Rust e front em JavaScript puro.

## Tecnologias

- Rust, axum e tokio (servidor e API)
- SQLite com sqlx (persistência)
- HTML, CSS e JavaScript puro (interface)

## Como rodar

```
git clone https://github.com/sprsfilho/rust-task.git
cd rust-task
cargo run
```

Abra http://localhost:3000. O banco (`tarefas.db`) é criado automaticamente.

## API

| Método | Rota | O que faz |
|---|---|---|
| GET | /health | Verifica se o servidor está no ar |
| GET | /tasks | Lista as tarefas |
| POST | /tasks | Cria uma tarefa (`{"title": "..."}`) |
| PATCH | /tasks/{id} | Edita título ou marca como feita (`{"done": true}`) |
| DELETE | /tasks/{id} | Apaga a tarefa |

## O que aprendi

meu primeiro contato com um projeto back-end onde utilizei rust + um front-end com JS, HTML e CSS