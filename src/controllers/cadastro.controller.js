const cadastro = require("../data/cadastro.data");

const listar = (req, res) => {
    res.send(cadastro).end();
};

const buscar = (req, res) => {
    const cpf = req.params.cpf;

    var user = "";

    cadastro.forEach((cadastros, index) => {
        if(cadastros.cpf === cpf){
            user = cadastros;
        }
    });

    if(user === "" ) user = "nao encontrado";

    res.send(user).end();
};

module.exports = {
    listar,
    buscar
};