import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const DischargeSummaryView = () => {
  const { admissionId } = useParams();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      const { data } = await api.get(`/discharge-summaries/${admissionId}`);
      setSummary(data);
    };
    fetchSummary();
  }, [admissionId]);

  if (!summary) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard discharge-summary-print">
      <h2>Discharge Summary</h2>

      <p><strong>Patient:</strong> {summary.admission.patientName}</p>
      <p><strong>Age / Gender:</strong> {summary.admission.age} / {summary.admission.gender}</p>
      <p><strong>Admitted On:</strong> {new Date(summary.admission.admissionDate).toLocaleDateString()}</p>
      <p><strong>Discharged On:</strong> {new Date(summary.dischargeDate).toLocaleDateString()}</p>
      <p><strong>Attending Doctor:</strong> Dr. {summary.doctor.name} ({summary.doctor.specialization})</p>
      <p><strong>Final Outcome:</strong> {summary.finalOutcome}</p>

      <h3>Treatment Summary</h3>
      <pre className="treatment-summary">{summary.treatmentSummary}</pre>

      <h3>Follow-up Advice</h3>
      <p>{summary.followUpAdvice || "None provided."}</p>

      <button onClick={() => window.print()}>Print Summary</button>
    </div>
  );
};

export default DischargeSummaryView;
