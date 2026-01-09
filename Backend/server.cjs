const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 5000;

/* ---------- MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());

/* ---------- DATABASE ---------- */
const db = new sqlite3.Database("./data.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      priority TEXT NOT NULL
    )
  `);
});

/* ---------- ROUTES ---------- */

// GET all notes
app.get("/notes", (req, res) => {
  db.all("SELECT * FROM notes ORDER BY CASE priority WHEN 'high' THEN 3 WHEN 'medium' THEN 2 ELSE 1 END DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ADD note
app.post("/notes", (req, res) => {
  const { title, content, priority } = req.body;

  db.run(
    "INSERT INTO notes (title, content, priority) VALUES (?, ?, ?)",
    [title, content, priority],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// UPDATE note
app.put("/notes/:id", (req, res) => {
  const { title, content, priority } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE notes SET title = ?, content = ?, priority = ? WHERE id = ?",
    [title, content, priority, id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

// DELETE note
app.delete("/notes/:id", (req, res) => {
  db.run("DELETE FROM notes WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

/* ---------- START SERVER ---------- */
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
