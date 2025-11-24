const express = require('express');
const router = express.Router();
const pool = require('../database/database');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT m.id, m.fecha,
                   e.nombre AS estudiante,
                   c.nombre AS curso
            FROM matricula m
            JOIN estudiante e ON m.id_estudiante = e.id
            JOIN curso c ON m.id_curso = c.id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener matrículas" });
    }
});

router.post('/', async (req, res) => {
    try {
        const { id_estudiante, id_curso, fecha } = req.body;
        const [result] = await pool.query(
            "INSERT INTO matricula (id_estudiante, id_curso, fecha) VALUES (?, ?, ?)",
            [id_estudiante, id_curso, fecha]
        );
        res.status(201).json({ mensaje: "Matrícula registrada", id: result.insertId });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al registrar matrícula" });
    }
});

module.exports = router;
