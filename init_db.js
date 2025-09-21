const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./cornguard.db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS diagnoses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_path TEXT,
    symptoms TEXT,
    disease TEXT,
    solution TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );`, (err) => {
    if (err) console.error("DB init error:", err);
    else console.log("Database initialized (cornguard.db).");
    db.close();
  });
});
