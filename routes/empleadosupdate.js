const express = require("express");
const router = express.Router();
const connection = require("../db/connection");


// Aceptar GET y POST como en PHP
router.all("/", (req, res) => {

    // Datos desde POST (body) o GET (query)
    const id_empleado = req.body.id_empleado || req.query.id_empleado;
    const id_local    = req.body.id_local    || req.query.id_local;
    const nombres     = req.body.nombres     || req.query.nombres;
    const apellidos   = req.body.apellidos   || req.query.apellidos;
    const cargo       = req.body.cargo       || req.query.cargo;
    const telefono    = req.body.telefono    || req.query.telefono;

    if (!id_empleado) {
        return res.json({ error: "Falta id_empleado" });
    }

    const sql = `
        UPDATE empleado
        SET nombres = ?,
            id_local = ?,
            apellidos = ?,
            cargo = ?,
            telefono = ?
        WHERE id_empleado = ?
    `;

    const values = [nombres, id_local, apellidos, cargo, telefono, id_empleado];

    connection.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error al actualizar empleado:", err);
            return res.status(500).json({ error: "Error al actualizar" });
        }

        res.json({
            filas_afectadas: result.affectedRows
        });
    });
});

module.exports = router;
