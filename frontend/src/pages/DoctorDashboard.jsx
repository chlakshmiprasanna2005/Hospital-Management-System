import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);

  const fetchActivePatients = async () => {
    const { data } = await api.get("/admissions/my-active");
    setPatients(data);
  };

  useEffect(() => {
    fetchActivePatients();
  }, []);

  return (
    <div className="dashboard">
      <h2>My Active Patients</h2>

      <div className="patient-grid">
        {patients.map((p) => (
          <div className="patient-card" key={p._id}>
            <h3>{p.patientName}</h3>
            <p><strong>Age:</strong> {p.age} &nbsp; <strong>Gender:</strong> {p.gender}</p>
            <p><strong>Symptoms:</strong> {p.symptoms}</p>
            <p><strong>Admitted:</strong> {new Date(p.admissionDate).toLocaleDateString()}</p>
            <p><strong>Progress notes:</strong> {p.progressNotes.length}</p>
            <Link to={`/admissions/${p._id}`}>
              <button className="discharge-btn">Manage Treatment</button>
            </Link>
          </div>
        ))}

        {patients.length === 0 && <p>No active patients assigned to you.</p>}
      </div>
    </div>
  );
};

export default DoctorDashboard;
