const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 9090;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Sid@172041", // your MySQL password
  database: "nss_db"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    process.exit(1); // stop server if DB fails
  } else {
    console.log("Connected to MySQL database ✅");
  }
});

// Route: Save enrollment
app.post("/api/enroll", (req, res) => {
  const { fullname, email, phone, college, interest, notes } = req.body;

  const sql = `INSERT INTO enrollments (fullname, email, phone, college, interest, notes) VALUES (?,?,?,?,?,?)`;

  db.query(sql, [fullname, email, phone, college, interest, notes], (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.json({ success: true, message: "Enrollment saved to database", id: result.insertId });
    }
  });
});

// Route: Get all volunteers
app.get("/api/volunteers", (req, res) => {
  db.query("SELECT * FROM enrollments ORDER BY created_at DESC", (err, results) => {
    if (err) {
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.json(results);
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${9090}`);
});
