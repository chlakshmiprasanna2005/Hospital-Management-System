const PatientAdmission = require("../models/PatientAdmission");
const DischargeSummary = require("../models/DischargeSummary");

const createAdmission = async (req, res) => {
  try {
    const { patientName, age, gender, contactNumber, symptoms, assignedDoctor } = req.body;

    const admission = await PatientAdmission.create({
      patientName,
      age,
      gender,
      contactNumber,
      symptoms,
      assignedDoctor,
      admittedBy: req.user.id,
    });

    res.status(201).json(admission);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getAllAdmissions = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const admissions = await PatientAdmission.find()
      .populate("assignedDoctor", "name specialization")
      .sort({ admissionDate: -1 });

    res.status(200).json(admissions);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
const getMyActivePatients = async (req, res) => {
  try {
    const patients = await PatientAdmission.find({
      assignedDoctor: req.user.id,
      status: "active",
    }).sort({ admissionDate: -1 });

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getAdmissionById = async (req, res) => {
  try {
    const admission = await PatientAdmission.findById(req.params.id).populate(
      "assignedDoctor",
      "name specialization"
    );

    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    const isAssignedDoctor = admission.assignedDoctor._id.toString() === req.user.id;
    if (req.user.role !== "admin" && !isAssignedDoctor) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(admission);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateTreatment = async (req, res) => {
  try {
    const admission = await PatientAdmission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    if (admission.assignedDoctor.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not your assigned patient" });
    }

    if (admission.status !== "active") {
      return res.status(400).json({ message: "Patient already discharged" });
    }

    const { vitals, note, prescription } = req.body;

    if (vitals) {
      admission.vitals.push({ ...vitals, recordedBy: req.user.id });
    }
    if (note) {
      admission.progressNotes.push({ note, addedBy: req.user.id });
    }
    if (prescription) {
      admission.prescriptions.push(prescription);
    }

    await admission.save();
    res.status(200).json(admission);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const dischargePatient = async (req, res) => {
  try {
    const admission = await PatientAdmission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    if (admission.assignedDoctor.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not your assigned patient" });
    }

    if (admission.status !== "active") {
      return res.status(400).json({ message: "Patient already discharged" });
    }

    const { finalOutcome, followUpAdvice, treatmentSummary } = req.body;

    const autoSummary =
      treatmentSummary ||
      admission.progressNotes.map((n) => `- ${n.note}`).join("\n") ||
      "No progress notes recorded.";

    const summary = await DischargeSummary.create({
      admission: admission._id,
      doctor: req.user.id,
      treatmentSummary: autoSummary,
      finalOutcome: finalOutcome || "Successfully Treated",
      followUpAdvice: followUpAdvice || "",
    });

    admission.status = "discharged";
    await admission.save();

    res.status(201).json({
      message: "Patient successfully discharged",
      dischargeSummary: summary,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createAdmission,
  getAllAdmissions,
  getMyActivePatients,
  getAdmissionById,
  updateTreatment,
  dischargePatient,
};
