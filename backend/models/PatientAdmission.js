const mongoose = require("mongoose");

const vitalSchema = new mongoose.Schema(
  {
    temperature: { type: String },
    bloodPressure: { type: String },
    pulse: { type: String },
    recordedAt: { type: Date, default: Date.now },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { _id: false }
);

const progressNoteSchema = new mongoose.Schema(
  {
    note: { type: String, required: true },
    addedAt: { type: Date, default: Date.now },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { _id: false }
);

const prescriptionEntrySchema = new mongoose.Schema(
  {
    medicineName: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
    prescribedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const patientAdmissionSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
    contactNumber: { type: String, required: true },
    symptoms: { type: String, required: true },

    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    admittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    admissionDate: { type: Date, default: Date.now },

    status: {
      type: String,
      enum: ["active", "discharged"],
      default: "active",
    },

    vitals: [vitalSchema],
    progressNotes: [progressNoteSchema],
    prescriptions: [prescriptionEntrySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("PatientAdmission", patientAdmissionSchema);
