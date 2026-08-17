const mongoose = require("mongoose");

const dischargeSummarySchema = new mongoose.Schema(
  {
    admission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PatientAdmission",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    treatmentSummary: {
      type: String,
      required: true, 
    },
    finalOutcome: {
      type: String,
      enum: ["Successfully Treated", "Referred", "Left Against Advice"],
      default: "Successfully Treated",
    },
    followUpAdvice: {
      type: String,
      default: "",
    },
    dischargeDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DischargeSummary", dischargeSummarySchema);
