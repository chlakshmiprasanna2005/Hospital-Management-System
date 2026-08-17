const express = require("express");
const router = express.Router();
const {
  createAdmission,
  getAllAdmissions,
  getMyActivePatients,
  getAdmissionById,
  updateTreatment,
  dischargePatient,
} = require("../controllers/admissionController");
const protect = require("../middleware/authMiddleware");
const roleCheck = require("../middleware/roleMiddleware");

router.post("/", protect, roleCheck("admin", "doctor"), createAdmission);
router.get("/", protect, roleCheck("admin"), getAllAdmissions);
router.get("/my-active", protect, roleCheck("doctor"), getMyActivePatients);
router.get("/:id", protect, getAdmissionById);
router.put("/:id/update", protect, roleCheck("doctor"), updateTreatment);
router.post("/:id/discharge", protect, roleCheck("doctor"), dischargePatient);

module.exports = router;
