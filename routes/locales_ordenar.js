const express = require("express");
const router = express.Router();
const connection = require("../db/connection");


// Lista de columnas permitidas (seguridad)
const columnasPermitidas = [
    "id_local", 
    "nombre_local", 
    "direccion", 
    "distrito", 
    "ciudad",
    "aforo",
    "encargado_local"
];

// Orden permitido
const ordenPermitido = ["ASC", "DESC"];

router.get("/", (req, res) => {
    const columna = req.query.columna;
    const orden = req.query.orden?.toUpperCase();

    // Validaciones de seguridad
    if (!columnasPermitidas.includes(columna)) {
        return res.status(400).json({ error: "Columna no permitida" });
    }

    if (!ordenPermitido.includes(orden)) {
        return res.status(400).json({ error: "Orden no permitido" });
    }

    const sql = `
        SELECT id_local, nombre_local, direccion, distrito, ciudad, aforo, encargado_local
        FROM local
        ORDER BY ${columna} ${orden}
    `;

    connection.query(sql, (err, rows) => {
        if (err) {
            console.error("Error en consulta:", err);
            return res.status(500).json({ error: "Error en la consulta" });
        }

        res.json(rows); // Igual que en PHP
    });
});

module.exports = router;
