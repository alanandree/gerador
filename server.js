const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: "API funcionando 👊" });
});

app.get('/generate', async (req, res) => {
  try {
    const response = await fetch('https://randomuser.me/api/');
    const data = await response.json();

    const user = data.results[0];

    res.json({
      email: user.email,
      senha: Math.random().toString(36).slice(-8),
      nome: user.name.first
    });

  } catch (error) {
    res.status(500).json({ error: "Erro ao gerar usuário" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});