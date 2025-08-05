const mysql = require("mysql2");

const conexao = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "221289",
  database: "loja",
});

conexao.connect((erro) => {
  if (erro) {
    console.log("------- Erro ao se conectar com o BD --------", erro);
  } else {
    console.log("------- CONECTADO AO BD --------");
  }
});

module.exports = conexao;
