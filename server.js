const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

/* Conexão com o MySQL */
const pool = mysql.createPool({
  host: 'localhost',
  user: 'dev',
  password: 'dev',
  database: 'site',
  waitForConnections: true,
  connectionLimit: 10
});

/* Endpoint GET - retorna JSON */
app.get('/tecnologias', async (req, res) => {
  try {
    // const [rows] = await pool.query(
    //   'SELECT nome, imagem FROM tecnologias'
    // );

    rows = [
        {"nome": "PHP", "imagem": "img/tecnologias/php.png"},
        {"nome": "Laravel", "imagem": "img/tecnologias/laravel.png"}
    ]    

    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* Endpoint POST - recebe JSON */
app.post('/clientes', async (req, res) => {
  const { nome, email } = req.body;

  try {
    await pool.query(
      'INSERT INTO clientes (nome, email) VALUES (?, ?)',
      [nome, email]
    );
    res.json({ sucesso: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* Start do servidor */
app.listen(3000, () => {
  console.log('Servidor Node rodando em http://localhost:3000');
});
