const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const Produtos = require("./models/Produtos");
const e = require("express");

// config body parser: 
// util para fazer a manipulação das requisições
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

// criar produto
app.post("/cadastro",function(req,res){
    Produtos.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao 
    }).then(function(){
        res.send("Produto cadastrado com sucesso.");
    }).catch(function(erro){
        res.send("Erro. Produto não cadastrado "+erro);
    })
})

//listar todos os produtos
app.get("/",function(req,res){
    Produtos.findAll().then(function(produtos){
        res.send({produtos: produtos})
    })
});

//listar pelo nome do produto: passando o parametro
app.get("/:nome",function(req,res){
 Produtos.findAll({where: {"nome": req.params.nome}})
 .then(function(produto){
    res.send(produto);
 }).catch(function(erro){
    res.send("Produto não encontrado na base de dados "+erro);
 });
});

//atualizar produtos
app.patch("/atualizar/:id",function(req,res){
    Produtos.update({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao},
    {where:{"id": req.params.id}}
).then(function(){
 res.send("Sucesso ao atualizar os dados do produto");
}).catch(function(erro){
 res.send("Erro ao atualizar os dados do produto "+erro);
});
});

//deletar produtos
app.delete("/deletar/:id",function(req,res){
    Produtos.destroy({where: {"id": req.params.id}}).then(function(){
        res.send("Produto deletado com sucesso");
    }).catch(function(erro){
        res.send("Erro ao deletar produto " +erro);
    });
});

const PORT = process.env.PORT || 8081;
app.listen(PORT,"0.0.0.0",function(){
 console.log("testando o back-end")
});