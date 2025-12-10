const express = require("express");
const router = express.Router();
const connection = require("../db/connection");

// GET: /api/plato_paginacion
router.get("/", (req, res) => {
    // --- Parámetros ---
    const filas_pagina = parseInt(req.query.filas_pagina) || 8;
    const numero_pagina = parseInt(req.query.numero_pagina) || 1;
    const id_tipoplato = parseInt(req.query.id_tipoplato) || 0;

    const inicio_pagina = (numero_pagina - 1) * filas_pagina;

    // --- Consulta principal ---
    const sql = `
        SELECT id_plato, nombre_plato, descripcion, precio, origen, Encargado, historia, imagenchica
        FROM plato
        WHERE id_tipoplato = ?
        LIMIT ?, ?
    `;

    connection.query(sql, [id_tipoplato, inicio_pagina, filas_pagina], (err, rows) => {
        if (err) {
            console.error("Error en consulta principal:", err);
            return res.status(500).json({ error: "Error en la consulta" });
        }

        // --- Total de filas ---
        const sqlTotal = `
            SELECT COUNT(id_plato) AS total 
            FROM plato 
            WHERE id_tipoplato = ?
        `;

        connection.query(sqlTotal, [id_tipoplato], (err2, result) => {
            if (err2) {
                console.error("Error en consulta total:", err2);
                return res.status(500).json({ error: "Error obteniendo el total" });
            }

            const totalFilas = result[0].total;

            // --- Respuesta final ---
            res.json({
                total: totalFilas,
                platos: rows
            });
        });
    });
});

module.exports = router;
