const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Array em memória para armazenar tarefas (simulando um banco de dados)
let tarefas = [
  { id: '1', titulo: 'Aprender Node.js', descricao: 'Estudar Node.js', concluida: false },
  { id: '2', titulo: 'Criar API', descricao: 'Criar uma API CRUD', concluida: false }
];

// ===== CRUD OPERATIONS =====

// CREATE - POST /api/tarefas
app.post('/api/tarefas', (req, res) => {
  const { titulo, descricao } = req.body;

  // Validação básica
  if (!titulo || !descricao) {
    return res.status(400).json({
      erro: 'Título e descrição são obrigatórios'
    });
  }

  const novaTarefa = {
    id: uuidv4(),
    titulo,
    descricao,
    concluida: false,
    dataCriacao: new Date()
  };

  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

// READ - GET /api/tarefas (obter todas)
app.get('/api/tarefas', (req, res) => {
  res.json({
    total: tarefas.length,
    tarefas
  });
});

// READ - GET /api/tarefas/:id (obter uma específica)
app.get('/api/tarefas/:id', (req, res) => {
  const { id } = req.params;
  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({
      erro: 'Tarefa não encontrada'
    });
  }

  res.json(tarefa);
});

// UPDATE - PUT /api/tarefas/:id
app.put('/api/tarefas/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, concluida } = req.body;

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({
      erro: 'Tarefa não encontrada'
    });
  }

  // Atualizar campos fornecidos
  if (titulo !== undefined) tarefa.titulo = titulo;
  if (descricao !== undefined) tarefa.descricao = descricao;
  if (concluida !== undefined) tarefa.concluida = concluida;

  res.json(tarefa);
});

// DELETE - DELETE /api/tarefas/:id
app.delete('/api/tarefas/:id', (req, res) => {
  const { id } = req.params;
  const indice = tarefas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({
      erro: 'Tarefa não encontrada'
    });
  }

  const tarefaRemovida = tarefas.splice(indice, 1);
  res.json({
    mensagem: 'Tarefa removida com sucesso',
    tarefa: tarefaRemovida[0]
  });
});

// Rota raiz (teste)
app.get('/', (req, res) => {
  res.json({
    mensagem: 'Bem-vindo à API CRUD de Tarefas',
    endpoints: {
      'GET /api/tarefas': 'Obter todas as tarefas',
      'GET /api/tarefas/:id': 'Obter tarefa específica',
      'POST /api/tarefas': 'Criar nova tarefa',
      'PUT /api/tarefas/:id': 'Atualizar tarefa',
      'DELETE /api/tarefas/:id': 'Deletar tarefa'
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 API rodando em http://localhost:${PORT}`);
  console.log(`📝 Acesse http://localhost:${PORT}/ para ver os endpoints disponíveis`);
});
