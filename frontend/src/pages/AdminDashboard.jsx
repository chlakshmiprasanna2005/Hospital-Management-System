import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AdminDashboard = () => {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    const fetchAdmissions = async () => {
      const { data } = await api.get("/admissions");
      setAdmissions(data);
    };
    fetchAdmissions();
  }, []);

  return (
    <div className="dashboard">
      <h2>All Patient Admissions</h2>
      <ul className="list">
        {admissions.map((a) => (
          <li key={a._id}>
            <strong>{a.patientName}</strong> ({a.age}, {a.gender}) — Dr. {a.assignedDoctor?.name}
            {" — "}
            <span className={`status ${a.status}`}>{a.status}</span>
            {" "}
            <Link to={`/admissions/${a._id}`}>View Details</Link>
            {a.status === "discharged" && (
              <>
                {" | "}
                <Link to={`/discharge-summary/${a._id}`}>Discharge Summary</Link>
              </>
            )}
          </li>
        ))}
        {admissions.length === 0 && <p>No admissions recorded yet.</p>}
      </ul>
    </div>
  );
};

export default AdminDashboard;
