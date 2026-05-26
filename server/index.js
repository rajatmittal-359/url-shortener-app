const express = require("express");
const cors = require("cors");
const pool = require("./db");
const app = express();
const { nanoid } = require("nanoid");
require("dotenv").config();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});
app.post("/shorten", async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        error: "URL is required",
      });
    }

    const shortCode = nanoid(6);

    const result = await pool.query(
      `INSERT INTO urls (original_url, short_code)
       VALUES ($1, $2)
       RETURNING *`,
      [originalUrl, shortCode]
    );

    res.json({
      shortUrl: `http://localhost:5000/${shortCode}`,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server error",
    });
  }
});
app.get("/:shortCode", async (req, res) => {
  try {
    const { shortCode } = req.params;

    const result = await pool.query(
      "SELECT * FROM urls WHERE short_code = $1",
      [shortCode]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    const urlData = result.rows[0];

    await pool.query(
      "UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1",
      [shortCode]
    );

    res.redirect(urlData.original_url);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Server error",
    });
  }
}); 
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});