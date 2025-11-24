const express = require('express');
const router = express.Router();
const pool = require('../database/database');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM curso");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener cursos" });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM curso WHERE id = ?", [id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener curso" });
    }
});

router.post('/', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const [result] = await pool.query(
            "INSERT INTO curso (nombre, descripcion) VALUES (?, ?)", 
            [nombre, descripcion]
        );
        res.status(201).json({ id: result.insertId, nombre, descripcion });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al crear curso" });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        await pool.query(
            "UPDATE curso SET nombre = ?, descripcion = ? WHERE id = ?",
            [nombre, descripcion, id]
        );
        res.json({ mensaje: "Curso actualizado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar curso" });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM curso WHERE id = ?", [id]);
        res.json({ mensaje: "Curso eliminado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al eliminar curso" });
    }
});

module.exports = router;
