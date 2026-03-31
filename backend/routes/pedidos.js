const express = require('express');
const router = express.Router();

let pedidos = [];

// Criar pedido
router.post('/', (req, res) => {
    const { prato } = req.body;

    const novoPedido = {
        id: Date.now(),
        prato
    };

    pedidos.push(novoPedido);

    res.json({
        mensagem: "Pedido recebido!",
        pedido: novoPedido
    });
});

// Listar pedidos
router.get('/', (req, res) => {
    res.json(pedidos);
});

module.exports = router;