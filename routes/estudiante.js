const express = require('express');
const router = express.Router();
const pool = require('../database/database');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM estudiante");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener estudiantes" });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM estudiante WHERE id = ?", [id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener el estudiante" });
    }
});

router.post('/', async (req, res) => {
  try {
    const { nombre, email } = req.body;

    const [result] = await pool.query(
      "INSERT INTO estudiante (nombre, email) VALUES (?, ?)",
      [nombre, email]
    );

    res.status(201).json({ id: result.insertId, nombre, email });
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ mensaje: "Error al crear estudiante" });
  }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email } = req.body;
        await pool.query(
            "UPDATE estudiante SET nombre = ?, email = ? WHERE id = ?",
            [nombre, email, id]
        );
        res.json({ mensaje: "Estudiante actualizado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar estudiante" });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM estudiante WHERE id = ?", [id]);
        res.json({ mensaje: "Estudiante eliminado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al eliminar estudiante" });
    }
});

module.exports = router;
