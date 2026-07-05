// routes/verifyRoutes.js
// Certificate verification endpoints — full logic added in the Verification module
const express = require("express");
const router = express.Router();

router.get("/:certificateId", (req, res) => {
  res.status(501).json({ success: false, message: "Not implemented yet — coming in the Verification module" });
});

module.exports = router;
