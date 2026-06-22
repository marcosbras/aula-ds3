# API CRUD Básica em Node.js

Uma API simples e didática para operações CRUD (Create, Read, Update, Delete) usando Node.js e Express.

## 🚀 Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o servidor
```bash
npm start
```

O servidor rodará em `http://localhost:3000`

## 📝 Endpoints

### 1. GET / (Raiz)
Retorna os endpoints disponíveis
```http
GET http://localhost:3000/
```

### 2. CREATE - POST /api/tarefas
Criar uma nova tarefa
```http
POST http://localhost:3000/api/tarefas
Content-Type: application/json

{
  "titulo": "Fazer compras",
  "descricao": "Comprar alimentos no mercado"
}
```

### 3. READ - GET /api/tarefas
Obter todas as tarefas
```http
GET http://localhost:3000/api/tarefas
```

### 4. READ - GET /api/tarefas/:id
Obter uma tarefa específica
```http
GET http://localhost:3000/api/tarefas/1
```

### 5. UPDATE - PUT /api/tarefas/:id
Atualizar uma tarefa
```http
PUT http://localhost:3000/api/tarefas/1
Content-Type: application/json

{
  "titulo": "Fazer compras no supermercado",
  "descricao": "Comprar alimentos e bebidas",
  "concluida": true
}
```

### 6. DELETE - DELETE /api/tarefas/:id
Deletar uma tarefa
```http
DELETE http://localhost:3000/api/tarefas/1
```

## 🧪 Testando com cURL

```bash
# GET todas as tarefas
curl http://localhost:3000/api/tarefas

# Criar nova tarefa
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Nova tarefa","descricao":"Descrição da tarefa"}'

# GET tarefa específica
curl http://localhost:3000/api/tarefas/1

# UPDATE tarefa
curl -X PUT http://localhost:3000/api/tarefas/1 \
  -H "Content-Type: application/json" \
  -d '{"concluida":true}'

# DELETE tarefa
curl -X DELETE http://localhost:3000/api/tarefas/1
```

## 📦 Dependências

- **express**: Framework web para Node.js
- **uuid**: Gerador de IDs únicos

## 📋 Estrutura do Projeto

```
.
├── server.js          # Arquivo principal da API
├── package.json       # Dependências do projeto
└── README.md         # Este arquivo
```

## 💡 Características

- ✅ Operações CRUD completas
- ✅ Armazenamento em memória (sem banco de dados)
- ✅ Validação básica de dados
- ✅ IDs únicos usando UUID
- ✅ Respostas JSON estruturadas
- ✅ Códigos HTTP apropriados

## 🔄 Próximos Passos

Para expandir este projeto, você pode:

1. **Adicionar persistência em banco de dados** (MongoDB, PostgreSQL, etc.)
2. **Implementar autenticação** (JWT)
3. **Adicionar validação mais robusta** (joi, yup)
4. **Implementar tratamento de erros** mais completo
5. **Adicionar logs** (morgan, winston)
6. **Usar variáveis de ambiente** (dotenv)

## 📚 Referências

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [UUID Documentation](https://github.com/uuidjs/uuid)
