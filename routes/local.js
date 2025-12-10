const express = require('express');
const router = express.Router();

const connection = require("../db/connection");



router.get('/', (req, res) => {

    const sql = "SELECT * FROM local";

    connection.query(sql, (error, results) => {


        if (error) {
            console.error("Error al consultar la tabla local:", error);

            return res.status(500).json({
                error: "Error al ejecutar la consulta SQL."
            });
        }
        res.status(200).json(results);
    });
});

module.exports = router;