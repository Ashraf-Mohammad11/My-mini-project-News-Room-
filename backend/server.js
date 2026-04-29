const db = require('./db');
let articles = [
  { id: 1, title: 'First Article', content: 'This is content' },
  { id: 2, title: 'Second Article', content: 'More content here' }
];

const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const articleRoutes = require('./routes/articles');
app.use('/articles', articleRoutes);

// Test
app.get('/', (req, res) => {
  res.send('Backend is running');
});

//const PORT = 5000;
//app.listen(PORT, () => {
  //console.log(`Server running on http://localhost:${PORT}`);
//});

// Test API
app.get('/', (req, res) => {
  res.send('Backend is running');
});

// Articles API (fake data for now)
app.get('/articles', (req, res) => {
  db.all("SELECT * FROM articles", [], (err, rows) => {
    if (err) {
      throw err;
    }
    res.json(rows);
  });
});
app.put('/articles/:id', (req, res) => {
  const { title, content } = req.body;
  const id = parseInt(req.params.id); // 🔥 FIX HERE

  db.run(
    "UPDATE articles SET title = ?, content = ? WHERE id = ?",
    [title, content, id],
    function (err) {
      if (err) {
        return res.json(err);
      }

      res.json({ id, title, content });
    }
  );
});
app.post('/articles', (req, res) => {
  const { title, content } = req.body;

  db.run(
    "INSERT INTO articles (title, content) VALUES (?, ?)",
    [title, content],
    function (err) {
      if (err) {
        return res.json(err);
      }

      res.json({
        id: this.lastID,
        title,
        content,
        like: 0
      });
    }
  );
});
  app.delete('/articles/:id', (req, res) => {
  db.run("DELETE FROM articles WHERE id = ?", req.params.id, function (err) {
    if (err) {
      return res.json(err);
    }

    res.json({ message: "Deleted" });
  });
});
// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
