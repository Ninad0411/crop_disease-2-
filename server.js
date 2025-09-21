const express = require("express");
const path = require("path");
const multer = require("multer");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// ensure uploads folder exists
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

// static serving
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(UPLOAD_DIR));
app.use("/public", express.static(path.join(__dirname, "public")));
app.use("/", express.static(path.join(__dirname, "public")));

// setup sqlite
const db = new sqlite3.Database(path.join(__dirname, "cornguard.db"), (err) => {
  if (err) console.error("DB open error:", err);
});

// multer for upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, safeName);
  }
});
const upload = multer({ storage });

// API: save diagnosis (image optional)
app.post("/api/diagnosis", upload.single("image"), (req, res) => {
  try {
    const { symptoms, disease, solution } = req.body;
    const image_path = req.file ? req.file.filename : null;
    const symptomsStr = Array.isArray(symptoms) ? JSON.stringify(symptoms) : symptoms;

    db.run(
      `INSERT INTO diagnoses (image_path, symptoms, disease, solution) VALUES (?, ?, ?, ?)`,
      [image_path, symptomsStr, disease, solution],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, id: this.lastID });
      }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: get single diagnosis by id
app.get("/api/diagnosis/:id", (req, res) => {
  db.get(`SELECT * FROM diagnoses WHERE id = ?`, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row || {});
  });
});

// API: history (all)
app.get("/api/history", (req, res) => {
  db.all(`SELECT * FROM diagnoses ORDER BY created_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// API: serve image path (uploads already statically served at /uploads/...)

// fallback
app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => console.log(`CornGuard server running: http://localhost:${PORT}`));
