const express = require("express");

const router = express.Router();

const cadastroController = require("../controllers/cadastro.controller");

router.get("/cadastro", cadastroController.listar);
router.get("/cadastro/:cpf", cadastroController.buscar);


module.exports = router;