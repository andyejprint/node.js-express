const express = require('express');
const router = express.Router();

const connection = require("../db/connection");


router.get('/', (req, res) => {


    const sql = "SELECT * FROM empleado";

    // Ejecutar la consulta
    connection.query(sql, (error, results) => {
        // Manejo de error
        if (error) {
            console.error("Error al ejecutar la consulta:", error);
            // El status 500 indica un error interno del servidor
            return res.status(500).json({ error: "Error al consultar la base de datos." });
        }
        
        res.status(200).json(results);
    });
});

module.exports = router;