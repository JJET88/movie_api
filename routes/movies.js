import express from "express";
import pool from "../db.js";

const router = express.Router();


// GET all movies
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM movies");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET movie by id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM movies WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.status(200).json(rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// POST create movie
router.post("/", async (req, res) => {
  try {

    const { name, detail, coverimage, view, rating } = req.body;

    const [result] = await pool.query(
      `INSERT INTO movies (name, detail, coverimage, view, rating)
       VALUES (?, ?, ?, ?, ?)`,
      [name, detail, coverimage, view, rating]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      detail,
      coverimage,
      view,
      rating
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// PUT update movie
router.put("/:id", async (req, res) => {
  try {

    const { name, detail, coverimage, view, rating } = req.body;

    const [result] = await pool.query(
      `UPDATE movies
       SET name=?, detail=?, coverimage=?, view=?, rating=?
       WHERE id=?`,
      [name, detail, coverimage, view, rating, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.status(200).json({ message: "Movie updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE movie
router.delete("/:id", async (req, res) => {
  try {

    const [result] = await pool.query(
      "DELETE FROM movies WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.status(200).json({ message: "Movie deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;