// Importa o Express
import express, { json } from 'express'

// Inicializa o aplicativo
const app = express();
app.use(express.json())

// Define a porta onde o servidor vai rodar
const PORT = 3000;

const users = [
  {
    id: 1,
    nome: 'Ana'
  },
  {
    id: 2,
    nome: 'Carlos'
  }
];

// Cria uma rota básica (GET)
app.get('/', (req, res) => {
  res.send('Olá! O servidor está rodando perfeitamente.');
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  users.push(req.body)
  res.send('Novo usuário cadastrado!')
})


// Inicia o servidor e o faz escutar na porta definida
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
