const express = require("express");
const router = express.Router();
const connection = require("../db/connection");


// DELETE usando POST (igual que en PHP)
router.post("/", (req, res) => {

    const id_empleado = req.body.id_empleado;

    if (!id_empleado) {
        return res.json({ error: "Falta id_empleado" });
    }

    const sql = "DELETE FROM empleado WHERE id_empleado = ?";

    connection.query(sql, [id_empleado], (err, result) => {
        if (err) {
            console.error("Error al eliminar empleado:", err);
            return res.status(500).json({ error: "Error al eliminar" });
        }

        res.json({
            filas_afectadas: result.affectedRows
        });
    });
});

module.exports = router;
