const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const legacyDbPath = path.join(__dirname, "newsroom.db");
const db = new sqlite3.Database(":memory:");

function createArticlesTable(callback) {
  db.run(
    `
      CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        content TEXT,
        like INTEGER DEFAULT 0
      )
    `,
    (err) => {
      if (err) {
        console.error("Failed to initialize articles table:", err.message);
        return;
      }

      db.all("PRAGMA table_info(articles)", [], (pragmaErr, columns) => {
        if (pragmaErr) {
          console.error("Failed to inspect articles table:", pragmaErr.message);
          return;
        }

        const hasLikeColumn = columns.some((column) => column.name === "like");

        if (hasLikeColumn) {
          if (callback) callback();
          return;
        }

        db.run(
          "ALTER TABLE articles ADD COLUMN like INTEGER DEFAULT 0",
          (alterErr) => {
            if (alterErr) {
              console.error("Failed to add like column:", alterErr.message);
              return;
            }

            if (callback) callback();
          }
        );
      });
    }
  );
}

function migrateLegacyArticles() {
  if (!fs.existsSync(legacyDbPath)) {
    return;
  }

  db.get("SELECT COUNT(*) AS count FROM articles", [], (countErr, result) => {
    if (countErr) {
      console.error("Failed to count articles:", countErr.message);
      return;
    }

    if (result.count > 0) {
      return;
    }

    const legacyDb = new sqlite3.Database(legacyDbPath, sqlite3.OPEN_READONLY, (openErr) => {
      if (openErr) {
        console.error("Failed to open legacy database:", openErr.message);
      }
    });

    legacyDb.all(
      "SELECT id, title, content FROM articles ORDER BY id",
      [],
      (legacyErr, rows) => {
        if (legacyErr) {
          console.error("Failed to read legacy articles:", legacyErr.message);
          legacyDb.close();
          return;
        }

        if (rows.length === 0) {
          legacyDb.close();
          return;
        }

        const insertStatement = db.prepare(
          "INSERT INTO articles (id, title, content, like) VALUES (?, ?, ?, ?)"
        );

        rows.forEach((row) => {
          insertStatement.run([row.id, row.title, row.content, 0]);
        });

        insertStatement.finalize((finalizeErr) => {
          if (finalizeErr) {
            console.error("Failed to migrate legacy articles:", finalizeErr.message);
          }
        });

        legacyDb.close();
      }
    );
  });
}

db.serialize(() => {
  createArticlesTable(migrateLegacyArticles);
});

module.exports = db;
