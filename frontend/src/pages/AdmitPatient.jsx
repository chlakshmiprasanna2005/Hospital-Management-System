import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const AdmitPatient = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    gender: "male",
    contactNumber: "",
    symptoms: "",
    assignedDoctor: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data } = await api.get("/users/doctors");
      setDoctors(data);
    };
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/admissions", form);
      navigate(`/admissions/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to admit patient");
    }
  };

  return (
    <div className="form-container">
      <h2>Admit New Patient</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          value={form.contactNumber}
          onChange={handleChange}
          required
        />
        <textarea
          name="symptoms"
          placeholder="Symptoms / Reason for admission"
          value={form.symptoms}
          onChange={handleChange}
          required
        />
        <select name="assignedDoctor" value={form.assignedDoctor} onChange={handleChange} required>
          <option value="">Assign Doctor</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              Dr. {doc.name} — {doc.specialization}
            </option>
          ))}
        </select>
        <button type="submit">Admit Patient</button>
      </form>
    </div>
  );
};

export default AdmitPatient;
