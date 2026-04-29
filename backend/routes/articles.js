const express = require('express');
const router = express.Router();
const db = require('../db');

// GET
router.get('/', (req, res) => {
  db.all("SELECT * FROM articles", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// POST
router.post("/", (req, res) => {
  const { title, content } = req.body; // ✅ DEFINE HERE

  db.run(
    "INSERT INTO articles (title, content) VALUES (?, ?)",
    [title, content],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        id: this.lastID,
        title,
        content,
        like: 0
      });
    }
  );
});

// LIKE
router.put("/:id/like", (req, res) => {
  const { id } = req.params;

  db.run(
    "UPDATE articles SET like = like + 1 WHERE id = ?",
    [id],
    function (err) {
      if (err) return res.status(500).json(err);

      if (this.changes === 0) {
        return res.status(404).json({ message: "Article not found" });
      }

      db.get("SELECT * FROM articles WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json(err);
        res.json(row);
      });
    }
  );
});

// DELETE
router.delete('/:id', (req, res) => {
  db.run("DELETE FROM articles WHERE id = ?", req.params.id, function (err) {
    if (err) return res.status(500).json(err);

    res.json({ message: "Deleted" });
  });
});

module.exports = router;
