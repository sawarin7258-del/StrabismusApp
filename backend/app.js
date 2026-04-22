const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pool = require("./db");

const app = express(); // 👈 ต้องมีบรรทัดนี้ก่อน!

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// ✅ API รับวิดีโอ
app.post("/api/screening", upload.single("video"), async (req, res) => {
  try {
    const video = req.file?.filename;

    if (!video) {
      return res.status(400).json({ message: "No video uploaded" });
    }

    const result = Math.random() > 0.5 ? "normal" : "risk";

    const query = `
      INSERT INTO screenings (file_url, file_type, result)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [video, "video", result];

    const resultDB = await pool.query(query, values);

    res.json(resultDB.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
});

// ✅ test route
app.get("/", (req, res) => {
  res.send("API working");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
