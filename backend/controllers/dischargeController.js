const DischargeSummary = require("../models/DischargeSummary");

const getAllSummaries = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const summaries = await DischargeSummary.find()
      .populate("doctor", "name specialization")
      .populate("admission", "patientName age gender admissionDate")
      .sort({ dischargeDate: -1 });

    res.status(200).json(summaries);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getSummaryByAdmission = async (req, res) => {
  try {
    const summary = await DischargeSummary.findOne({
      admission: req.params.admissionId,
    })
      .populate("doctor", "name specialization")
      .populate("admission");

    if (!summary) {
      return res.status(404).json({ message: "Discharge summary not found" });
    }

    const isDoctor = summary.doctor._id.toString() === req.user.id;
    if (req.user.role !== "admin" && !isDoctor) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getAllSummaries, getSummaryByAdmission };
