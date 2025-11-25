const db = require("./db")

const Produto = db.sequelize.define("produtos",{
    nome: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    preco:{
        type: db.Sequelize.DOUBLE,
        allowNull: false,
    },
    descricao:{
        type: db.Sequelize.TEXT,
        allowNull: false
    }
});

/*Produto.create({
    nome: "gt force 750 ddr3 4GB",
    preco: "284.99",
    descricao: "Placa de video gt force 750 nvidia."

})*/

Produto.sync({force: false});
module.exports = Produto;
