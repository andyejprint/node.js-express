const express = require("express");
const router = express.Router();
const connection = require("../db/connection");


// Solo INSERT: se usará POST
router.post("/", (req, res) => {

    const id_local   = req.body.id_local;
    const nombres    = req.body.nombres;
    const apellidos  = req.body.apellidos;
    const cargo      = req.body.cargo;
    const telefono   = req.body.telefono;

    const sql = `
        INSERT INTO empleado (id_local, nombres, apellidos, cargo, telefono)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [id_local, nombres, apellidos, cargo, telefono];

    connection.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error al insertar empleado:", err);
            return res.status(500).json({ error: "Error al insertar" });
        }

        res.json({
            id_insertado: result.insertId
        });
    });
});

module.exports = router;
