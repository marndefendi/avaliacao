const express  = require("express"); 
const cors = require("cors");

const cadastroroutes = require("./src/routes/cadastro.routes");
const produtosroutes = require("./src/routes/produtos.routes");
const registrocompraroutes = require("./src/routes/registrocompra.routes");

const app = express (); 

app.use(cors());
app.use(express.json()); 

app.use(cadastroroutes); 
app.use(produtosroutes); 
app.use(registrocompraroutes); 

app.listen(3000, () => {
    console.log("servidor online na porta 3000");
});