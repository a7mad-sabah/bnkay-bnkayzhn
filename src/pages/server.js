import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // یوزەری MySQL
  password: "", // پاسۆردی MySQL
  database: "user_system",
});

// 📡 Route بۆ گەڕاندنی هەموو یوزەرەکان
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
