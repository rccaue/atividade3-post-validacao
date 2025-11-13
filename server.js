const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: "segredo",
  resave: false,
  saveUninitialized: true
}));

let fornecedores = [];
const usuario = { nome: "admin", senha: "123" };

app.get("/", (req, res) => {
  res.render("index", { msg: null });
});

app.get("/login", (req, res) => {
  res.render("login", { erro: null });
});

app.post("/login", (req, res) => {
  const { nome, senha } = req.body;
  if (nome === usuario.nome && senha === usuario.senha) {
    req.session.logado = true;
    res.redirect("/");
  } else {
    res.render("login", { erro: "Usuário ou senha incorretos!" });
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.render("index", { msg: "Logout efetuado com sucesso!" });
});

app.get("/fornecedor", (req, res) => {
  res.render("fornecedor", { erros: {}, dados: {}, fornecedores });
});

app.post("/fornecedor", (req, res) => {
  const { cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone } = req.body;
  let erros = {};

  if (!cnpj) erros.cnpj = "CNPJ é obrigatório.";
  if (!razao) erros.razao = "Razão Social é obrigatória.";
  if (!fantasia) erros.fantasia = "Nome Fantasia é obrigatório.";
  if (!endereco) erros.endereco = "Endereço é obrigatório.";
  if (!cidade) erros.cidade = "Cidade é obrigatória.";
  if (!uf) erros.uf = "UF é obrigatória.";
  if (!cep) erros.cep = "CEP é obrigatório.";
  if (!email) erros.email = "Email é obrigatório.";
  if (!telefone) erros.telefone = "Telefone é obrigatório.";

  if (Object.keys(erros).length > 0) {
    res.render("fornecedor", { erros, dados: req.body, fornecedores });
  } else {
    fornecedores.push(req.body);
    res.render("fornecedor", { erros: {}, dados: {}, fornecedores });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
