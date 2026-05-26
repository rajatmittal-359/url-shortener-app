const express = require("express");
const {
  testDb,
  shortenUrl,
  redirectToOriginal,
} = require("../controllers/urlController");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("API Running");
});

router.get("/test-db", testDb);
router.post("/shorten", shortenUrl);
router.get("/:shortCode", redirectToOriginal);

module.exports = router;
