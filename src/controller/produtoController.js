const service = require('../service/produtoService');


exports.listar = (req, res) => {
    service.getTodos((erro, resultado) => {
        if(erro){   
            return res.status(500).json({erro:" ---- Erro ao buscar produto ----"})
        }else{
            res.json(resultado)
        }
    })
}

exports.inserir = (req, res) => {
    service.criar(req.body, (erro,resultado) => {
        if(erro){
            return res.status(500).json({erro:"---- Erro ao inserir produto ----"})
        }else{
            res.status(201).json({mensagem:"---- PRODUTO INSERIDO COM SUCESSO! ---- ", id: resultado.insertId}) // ATENÇÃO AQUI !!!!
        }
    })
}

exports.atualizar = (req, res) => {
    const {id} = req.params;
    service.atualizar(id, req.body, (erro) => {
        if(erro){
            return res.status(500).json({erro: "---- Erro ao atualizar produto ----"})
        }else {
            res.json({mensagem:"---- PRODUTO ATUALZIADO COM SUCESSO! ----"})
        }
    })
}

exports.deletar = (req, res) => {
    const {id} = req.params;
    service.excluir(id, (erro) => {
        if(erro){
            return res.status(500).json({erro:"---- Erro ao deletar produto ---- "})
        }else{
            res.json({mensagem:"---- PRODUTO DELETADO COM SUCESSO ----"})
        }
    })
}