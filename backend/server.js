require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { Client } = require("pg");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// PostgreSQL client
const db = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});
db.connect()
  .then(() => console.log("Connected to RDS"))
  .catch((err) => console.error("DB Connection error:", err));

// API endpoint to save form data
app.post("/submit", async (req, res) => {
  const { name, email, phone, timeSlot, requirements } = req.body;

  try {
    await db.query(
      "INSERT INTO meetings (name, email, phone, timeslot, requirements) VALUES ($1, $2, $3, $4, $5)",
      [name, email, phone, timeSlot, requirements]
    );
    res.status(200).json({ message: "Form data saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
