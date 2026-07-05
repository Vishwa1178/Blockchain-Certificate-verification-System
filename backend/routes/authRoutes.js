// routes/authRoutes.js
// Auth endpoints — full logic added in the Authentication module (next step)
const express = require("express");
const router = express.Router();

// Placeholder — will be implemented in the next module
router.post("/register", (req, res) => {
  res.status(501).json({ success: false, message: "Not implemented yet — coming in the Auth module" });
});

router.post("/login", (req, res) => {
  res.status(501).json({ success: false, message: "Not implemented yet — coming in the Auth module" });
});

module.exports = router;
