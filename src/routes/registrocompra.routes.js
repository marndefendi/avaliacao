const express = require("express");

const router = express.Router();

const registrocompraController = require("../controllers/registrocompra.controller");

router.get("/registrocompra", registrocompraController.listar);
router.get("/registrocompra/:cpf", registrocompraController.buscar);
router.put("/registrocompras", registrocompraController.atualizar);
router.patch("/registrocompras/:cpf", registrocompraController.alterar);


module.exports = router;