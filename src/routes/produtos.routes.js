const express = require("express");

const router = express.Router();

const produtosController = require("../controllers/produtos.controller");

router.get("/produtos", produtosController.listar);
router.post("/produto", produtosController.cadastrar);
router.delete("/produtos/:codigo", produtosController.apagar);
router.put("/produto", produtosController.atualizar);
router.patch("/produto/:codigo", produtosController.alterar);


module.exports = router;