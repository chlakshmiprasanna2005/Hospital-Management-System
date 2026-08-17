const express = require("express");
const router = express.Router();
const { getDoctors, getMe } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");

router.get("/doctors", protect, getDoctors);
router.get("/me", protect, getMe);

module.exports = router;
