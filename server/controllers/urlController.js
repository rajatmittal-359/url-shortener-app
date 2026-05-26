const pool = require("../db");
const { nanoid } = require("nanoid");
const { validateOriginalUrl, isValidShortCode } = require("../utils/urlValidation");

const SHORT_CODE_LENGTH = 6;

function getBaseUrl(req) {
  // Prefer explicit env for production, fallback to request host.
  const envBase = process.env.BASE_URL;
  if (envBase) return envBase.replace(/\/+$/, "");
  return `${req.protocol}://${req.get("host")}`.replace(/\/+$/, "");
}

async function testDb(req, res) {
  try {
    const result = await pool.query("SELECT NOW()");
    return res.json(result.rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Database connection failed" });
  }
}

async function shortenUrl(req, res) {
  try {
    const { originalUrl } = req.body;

    const validation = validateOriginalUrl(originalUrl);
    if (validation.error) {
      return res.status(400).json({ error: validation.error });
    }

    const shortCode = nanoid(SHORT_CODE_LENGTH);

    const result = await pool.query(
      `INSERT INTO urls (original_url, short_code)
       VALUES ($1, $2)
       RETURNING *`,
      [validation.originalUrl, shortCode]
    );

    const baseUrl = getBaseUrl(req);
    return res.status(201).json({
      shortUrl: `${baseUrl}/${shortCode}`,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
}

async function redirectToOriginal(req, res) {
  try {
    const { shortCode } = req.params;

    if (!isValidShortCode(shortCode, SHORT_CODE_LENGTH)) {
      return res.status(400).json({ error: "Invalid short code" });
    }

    const result = await pool.query(
      "SELECT * FROM urls WHERE short_code = $1",
      [shortCode]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    const urlData = result.rows[0];

    await pool.query(
      "UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1",
      [shortCode]
    );

    return res.redirect(urlData.original_url);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  testDb,
  shortenUrl,
  redirectToOriginal,
};
