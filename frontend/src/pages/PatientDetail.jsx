import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const PatientDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [admission, setAdmission] = useState(null);

  // Treatment-update form state
  const [note, setNote] = useState("");
  const [vitals, setVitals] = useState({ temperature: "", bloodPressure: "", pulse: "" });
  const [medicine, setMedicine] = useState({ medicineName: "", dosage: "", frequency: "", duration: "" });

  // Discharge form state
  const [showDischargeForm, setShowDischargeForm] = useState(false);
  const [outcome, setOutcome] = useState("Successfully Treated");
  const [followUp, setFollowUp] = useState("");

  const fetchAdmission = async () => {
    const { data } = await api.get(`/admissions/${id}`);
    setAdmission(data);
  };

  useEffect(() => {
    fetchAdmission();
  }, [id]);

  const isAssignedDoctor =
    user?.role === "doctor" && admission?.assignedDoctor?._id === user._id;

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    await api.put(`/admissions/${id}/update`, { note });
    setNote("");
    fetchAdmission();
  };

  const handleAddVitals = async (e) => {
    e.preventDefault();
    await api.put(`/admissions/${id}/update`, { vitals });
    setVitals({ temperature: "", bloodPressure: "", pulse: "" });
    fetchAdmission();
  };

  const handleAddPrescription = async (e) => {
    e.preventDefault();
    await api.put(`/admissions/${id}/update`, { prescription: medicine });
    setMedicine({ medicineName: "", dosage: "", frequency: "", duration: "" });
    fetchAdmission();
  };

  const handleDischarge = async (e) => {
    e.preventDefault();
    await api.post(`/admissions/${id}/discharge`, {
      finalOutcome: outcome,
      followUpAdvice: followUp,
    });
    navigate(`/discharge-summary/${id}`);
  };

  if (!admission) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>{admission.patientName}</h2>
      <p>
        <strong>Age:</strong> {admission.age} &nbsp;
        <strong>Gender:</strong> {admission.gender} &nbsp;
        <strong>Contact:</strong> {admission.contactNumber}
      </p>
      <p><strong>Symptoms:</strong> {admission.symptoms}</p>
      <p><strong>Assigned Doctor:</strong> Dr. {admission.assignedDoctor?.name}</p>
      <p>
        <strong>Status:</strong>{" "}
        <span className={`status ${admission.status}`}>{admission.status}</span>
      </p>

      <h3>Progress Notes</h3>
      <ul className="list">
        {admission.progressNotes.map((n, i) => (
          <li key={i}>{new Date(n.addedAt).toLocaleString()} — {n.note}</li>
        ))}
        {admission.progressNotes.length === 0 && <p>No notes yet.</p>}
      </ul>

      <h3>Vitals</h3>
      <ul className="list">
        {admission.vitals.map((v, i) => (
          <li key={i}>
            {new Date(v.recordedAt).toLocaleString()} — Temp: {v.temperature}, BP: {v.bloodPressure}, Pulse: {v.pulse}
          </li>
        ))}
        {admission.vitals.length === 0 && <p>No vitals recorded yet.</p>}
      </ul>

      <h3>Prescriptions</h3>
      <ul className="list">
        {admission.prescriptions.map((m, i) => (
          <li key={i}>
            {m.medicineName} — {m.dosage}, {m.frequency}, for {m.duration}
          </li>
        ))}
        {admission.prescriptions.length === 0 && <p>No prescriptions yet.</p>}
      </ul>

      {isAssignedDoctor && admission.status === "active" && (
        <>
          <h3>Add Progress Note</h3>
          <form onSubmit={handleAddNote} className="form-container">
            <textarea
              placeholder="Today's progress note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button type="submit">Add Note</button>
          </form>

          <h3>Record Vitals</h3>
          <form onSubmit={handleAddVitals} className="form-container">
            <input
              type="text"
              placeholder="Temperature (e.g. 98.6°F)"
              value={vitals.temperature}
              onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
            />
            <input
              type="text"
              placeholder="Blood Pressure (e.g. 120/80)"
              value={vitals.bloodPressure}
              onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
            />
            <input
              type="text"
              placeholder="Pulse (e.g. 72 bpm)"
              value={vitals.pulse}
              onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
            />
            <button type="submit">Save Vitals</button>
          </form>

          <h3>Add Prescription</h3>
          <form onSubmit={handleAddPrescription} className="form-container">
            <input
              type="text"
              placeholder="Medicine Name"
              value={medicine.medicineName}
              onChange={(e) => setMedicine({ ...medicine, medicineName: e.target.value })}
            />
            <input
              type="text"
              placeholder="Dosage (e.g. 500mg)"
              value={medicine.dosage}
              onChange={(e) => setMedicine({ ...medicine, dosage: e.target.value })}
            />
            <input
              type="text"
              placeholder="Frequency (e.g. Twice a day)"
              value={medicine.frequency}
              onChange={(e) => setMedicine({ ...medicine, frequency: e.target.value })}
            />
            <input
              type="text"
              placeholder="Duration (e.g. 5 days)"
              value={medicine.duration}
              onChange={(e) => setMedicine({ ...medicine, duration: e.target.value })}
            />
            <button type="submit">Add Prescription</button>
          </form>

          <h3>Discharge</h3>
          {!showDischargeForm ? (
            <button className="discharge-btn" onClick={() => setShowDischargeForm(true)}>
              Process Discharge
            </button>
          ) : (
            <form onSubmit={handleDischarge} className="form-container">
              <select value={outcome} onChange={(e) => setOutcome(e.target.value)}>
                <option>Successfully Treated</option>
                <option>Referred</option>
                <option>Left Against Advice</option>
              </select>
              <textarea
                placeholder="Follow-up advice"
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
              />
              <div className="form-actions">
                <button type="submit">Confirm Discharge</button>
                <button type="button" onClick={() => setShowDischargeForm(false)}>Cancel</button>
              </div>
            </form>
          )}
        </>
      )}

      {admission.status === "discharged" && (
        <button className="discharge-btn" onClick={() => navigate(`/discharge-summary/${id}`)}>
          View Discharge Summary
        </button>
      )}
    </div>
  );
};

export default PatientDetail;
