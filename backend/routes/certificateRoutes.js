// routes/certificateRoutes.js
// Certificate issuance endpoints — full logic added in the Certificate Issuance module
const express = require("express");
const router = express.Router();

router.post("/issue", (req, res) => {
  res.status(501).json({ success: false, message: "Not implemented yet — coming in the Certificate Issuance module" });
});

module.exports = router;
