// routes/platos.js

const express = require('express');
const router = express.Router();
const connection = require("../db/connection");


router.get('/', (req, res) => {


    let sql;
    let params = []; 

    const id_plato = req.query.id_plato; // Obtener ?id_plato de la URL
    const id_tipoplato = req.query.id_tipoplato; // Obtener ?id_tipoplato de la URL

    if (id_plato) {

        sql = "SELECT * FROM plato WHERE id_plato = ?";
        
        params.push(parseInt(id_plato)); 
        
    } else if (id_tipoplato) {
        // 🔸 Filtrar por id_tipoplato
        sql = "SELECT * FROM plato WHERE id_tipoplato = ?";
        params.push(parseInt(id_tipoplato));

    } else {
        // 🔸 Mostrar todos los platos
        sql = "SELECT * FROM plato";
    }

    // Ejecutar la consulta en la base de datos
    connection.query(sql, params, (error, platos) => {
        // Manejo de Error de Base de Datos
        if (error) {
            console.error("Error al consultar la base de datos:", error);
            // Devolver un error 500
            return res.status(500).json({ error: "Error al ejecutar la consulta SQL", details: error.message });
        }

        res.status(200).json(platos); 
    });
});

module.exports = router;