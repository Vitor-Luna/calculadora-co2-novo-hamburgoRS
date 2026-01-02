const express = require("express");
const router = express.Router();
const { buscarHistoricoPorUsuario } = require("../models/historicoModels");

router.get("/", async (req, res) => {
    try {
        const idUsuario = req.query.usuario;

        if (!idUsuario) {
            return res.status(400).json({ erro: "Usuário não informado" });
        }

        const historico = await buscarHistoricoPorUsuario(idUsuario);
        res.json(historico);

    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: "Erro ao buscar histórico" });
    }
});

module.exports = router;
