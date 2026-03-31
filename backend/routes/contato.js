const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { nome, mensagem } = req.body;

    res.json({
        status: "Mensagem recebida",
        nome,
        mensagem
    });
});

module.exports = router;