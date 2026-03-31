const express = require('express');
const cors = require('cors');
const path = require('path');

const pedidosRouter = require('./routes/pedidos');
const contatoRouter = require('./routes/contato');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api/pedidos', pedidosRouter);
app.use('/api/contato', contatoRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});