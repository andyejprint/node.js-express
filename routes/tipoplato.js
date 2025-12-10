

const express = require('express');
const router = express.Router();

const connection = require("../db/connection");


router.get('/', (req, res) => {
    
   
    const id_tipoplato = req.query.id_tipoplato; 

    let sql;
    let params = []; 

    if (id_tipoplato) {
        sql = "SELECT * FROM tipoplato WHERE id_tipoplato = ?";
  
        params.push(parseInt(id_tipoplato)); 
        
    } else {
        // 🔹 Obtener todos los tipos de plato
        sql = "SELECT * FROM tipoplato";
    }

    // Ejecutar la consulta
    connection.query(sql, params, (error, results) => {
        // Manejo de Error
        if (error) {
            console.error("Error al ejecutar la consulta SQL:", error);
            // Devolvemos un error 500
            return res.status(500).json({ 
                error: "Error al consultar la tabla tipoplato." 
            });
        }
        
        res.status(200).json(results); 
    });
});

module.exports = router;