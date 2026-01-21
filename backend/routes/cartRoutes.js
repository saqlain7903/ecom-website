const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, (req, res) => {
  res.json({ message: "Cart data allowed only for logged-in users" });
});

module.exports = router;
