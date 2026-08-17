const express = require("express");
const router = express.Router();
const {
  getAllSummaries,
  getSummaryByAdmission,
} = require("../controllers/dischargeController");
const protect = require("../middleware/authMiddleware");

router.get("/", protect, getAllSummaries);
router.get("/:admissionId", protect, getSummaryByAdmission);

module.exports = router;
