const produtos = require("../data/produtos.data");

const listar = (req, res) => {
    res.send(produtos).end();
};

const cadastrar =(req, res) => {
    const data = req.body;
    produtos.push(data);
    res.status(201).send("produto cadastrado com sucesso").end();
};

const apagar = (req, res) => {
    const codigo = req.params.codigo;

    var indice = -1;

    produtos.forEach((produtos, index) =>{
        if(produto.codigo === codigo){
            indice = index;
        }
    });

    if(indice === -1){
        res.status(404). end();
    }else{
        produtos.splice(indice, 1);
        res.status(200).end();
    }
};

const atualizar = (req, res) => {
    const produ = req.body;

    var encontrei = false;

    produtos.forEach((produto, index) => {
        if(produto.codigo === produ.codigo){
            produtos[index] = produ;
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
    const codigo = req.params.codigo;
    const produUpdate = req.body;

    var indice = -1;

    produtos.forEach((produto, index) =>{
        if(produto.codigo === codigo){
            indice = index;
        }
    });


if(indice === -1){
    res.status(404).end();
} else{
    Object.keys(produUpdate).forEach((chave) => {
            produtos[indice][chave] = produUpdate[chave];
    });

    res.status(200).end();
}
};

module.exports = {
    listar,
    cadastrar,
    apagar,
    atualizar, 
    alterar
};