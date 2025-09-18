const registrocompra = require("../data/registrocompra.data");

const listar = (req, res) => {
    res.send(registrocompra).end();
};

const buscar = (req, res) => {
    const cpf = req.params.cpf;

    var registro = "";

    registrocompra.forEach((registrocompras, index) => {
        if(registrocompras.Cpf === cpf){
            registro = registrocompras;
        }
    });

    if(registro === "" ) registro = "nao encontrado";

    res.send(registro).end();
};

const atualizar = (req, res) => {
    const registro = req.body;

    var encontrei = false;

    registrocompra.forEach((registrocompras, index) => {
        if(registrocompras.cpf === registro.cpf){
            registrocompra[index] = registro;
            encontrei = true;
        }

    });

    if(encontrei == false){
        res.status(404).end();
    }else{
        res.status(201).end();
    }

};

const alterar = (req, res) => {
    const cpf = req.params.cpf;
    const registroUpdate = req.body;

    var indice = -1;

    registrocompra.forEach((registrocompras, index) =>{
        if(registrocompras.cpf === cpf){
            indice = index;
        }
    });


if(indice === -1){
    res.status(404).end();
} else{
    Object.keys(registroUpdate).forEach((chave) => {
            registrocompra[indice][chave] = registroUpdate[chave];
    });

    res.status(200).end();
}
};


module.exports = {
    listar,
    buscar,
    atualizar, 
    alterar
};