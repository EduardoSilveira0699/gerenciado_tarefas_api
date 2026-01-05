# 🗂️ Gerenciador de Tarefas — API REST + Interface Web

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green.svg)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange.svg)

Projeto de Gerenciador de Tarefas com API REST, desenvolvido com foco em arquitetura limpa, boas práticas de backend, separação de camadas, testes automatizados e uma interface web moderna integrada à API.

Ideal para portfólio, estudo de FastAPI e projetos full stack (backend + frontend simples).

---

## 🎯 Objetivo do Projeto

Disponibilizar uma API REST para gerenciamento de tarefas, permitindo:

- Criar tarefas
- Listar tarefas
- Atualizar status
- Deletar tarefas

Tudo isso com:

- Regras de negócio isoladas
- Banco desacoplado
- API documentada (Swagger)
- Interface web consumindo a API

---

## 🚀 Tecnologias Utilizadas

### Backend
- Python 3.10+
- FastAPI
- Uvicorn
- MySQL
- mysql-connector-python
- python-dotenv
- pytest
- Arquitetura em camadas (Model, Service, Repository)

### Frontend
- HTML5
- CSS3
- JavaScript (Fetch API)

---

## 📌 Funcionalidades

✔ Criar tarefas via API  
✔ Listar tarefas via API  
✔ Atualizar status (pendente / concluído)  
✔ Deletar tarefas  
✔ Interface web integrada  
✔ Validações de dados  
✔ Logs de execução  
✔ Testes unitários desacoplados do banco  

---

## 🧱 Arquitetura do Projeto

O projeto segue uma arquitetura organizada por responsabilidade:

- **api/** → Inicialização da API FastAPI e rotas
- **models/** → Entidades do domínio
- **services/** → Regras de negócio
- **repositories/** → Acesso ao banco de dados
- **database/** → Conexão com MySQL
- **utils/** → Validações e logs
- **frontend/** → Interface web (HTML, CSS, JS)
- **tests/** → Testes automatizados

---

## 📂 Estrutura de Pastas

```
Projeto_v1-main/
│
├── api/
│   ├── main.py          # Inicialização da API FastAPI
│   └── routes/          # Rotas da aplicação
│
├── database/
│   └── conexao.py       # Conexão com MySQL
│
├── models/
│   └── tarefa.py        # Entidade Tarefa
│
├── repositories/
│   └── tarefa_repository.py
│
├── services/
│   └── tarefa_service.py
│
├── utils/
│   ├── validation.py
│   └── logger.py
│
├── frontend/
│   ├── index.html       # Interface web
│   ├── style.css
│   └── script.js
│
├── tests/
│   ├── test_tarefa_service.py
│   ├── test_validation.py
│   └── test_datas.py
│
├── logs/
│   └── app.log
│
├── .env
├── .env.example
├── requirements.txt
└── README.md
```

---

## ⚙️ Configuração do Ambiente

### 1️⃣ Criar e ativar o ambiente virtual (Windows)

```bash
python -m venv venv
.\venv\Scripts\activate
```

### 2️⃣ Instalar dependências

```bash
pip install -r requirements.txt
```

### 3️⃣ Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASS=sua_senha
DB_NAME=tarefas_db
```

> ⚠️ **Nunca envie o `.env` para o GitHub**  
> Use `.env.example` como modelo.

---

## 🗄️ Configuração do Banco de Dados

### Criar o banco

```sql
CREATE DATABASE tarefas_db;
```

### Criar a tabela

```sql
CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    status ENUM('pendente', 'concluido') DEFAULT 'pendente'
);
```

---

## ▶️ Executando a Aplicação

Com o ambiente virtual ativado:

```bash
uvicorn api.main:app --reload
```

Acesse no navegador:

- **API:** http://localhost:8000
- **Swagger (docs):** http://localhost:8000/docs
- **Interface Web:** http://localhost:8000

---

## 🧪 Testes Automatizados

O projeto possui testes unitários, cobrindo:

- Validações
- Regras de negócio
- Services
- Fluxos válidos e inválidos

### Executar os testes:

```bash
pytest -v
```

---

## 📈 Evolução do Projeto

### 🔹 Versão Inicial
- Projeto em terminal (CLI)
- CRUD simples
- Banco direto

### 🔹 Versão Atual
- API REST com FastAPI
- Arquitetura em camadas
- Frontend integrado
- Testes automatizados
- Logs estruturados

### 🔜 Próximos Passos
- Paginação e filtros
- Autenticação (JWT)
- Docker
- Deploy (Railway / Render)
- CI/CD com GitHub Actions

---

## 👤 Autor

**Eduardo Silveira da Silva**  
Estudante de Análise e Desenvolvimento de Sistemas

**Habilidades:** Python • FastAPI • SQL • Automação • Backend

Projeto desenvolvido com foco em boas práticas e evolução profissional 🚀

---

## 📄 Licença

Este projeto é livre para estudos, melhorias e contribuições.

Sinta-se à vontade para clonar, testar e evoluir 💻✨