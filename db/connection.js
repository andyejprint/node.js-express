const mysql = require("mysql");

const connection = mysql.createConnection({
    host: "mysql-estrada.alwaysdata.net",
    user: "estrada",
    password: "bony12345",
    database: "estrada_empresa"
});

connection.connect((err) => {
    if (err) {
        console.log("Error al conectar a la base de datos");
        return;
    }
    console.log("Conectado a la base de datos");
});

module.exports = connection;
