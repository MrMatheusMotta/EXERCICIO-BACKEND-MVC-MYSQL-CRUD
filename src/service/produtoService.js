const repositorio = require("../repository/produtoRepository");

exports.getTodos = (retorno) => {
  repositorio.buscarTodos(retorno);
};
exports.criar = (produto, retorno) => {
  repositorio.inserir(produto, retorno);
};
exports.atualizar = (id, produto, retorno) => {
  repositorio.atualizar(id, produto, retorno);
};
exports.excluir = (id, retorno) => {
  repositorio.deletar(id, retorno);
};
