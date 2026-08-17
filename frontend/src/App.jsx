import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdmitPatient from "./pages/AdmitPatient";
import PatientDetail from "./pages/PatientDetail";
import DischargeSummaryView from "./pages/DischargeSummaryView";

function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/doctor"
          element={user?.role === "doctor" ? <DoctorDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin"
          element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/admit"
          element={user ? <AdmitPatient /> : <Navigate to="/login" />}
        />

        <Route
          path="/admissions/:id"
          element={user ? <PatientDetail /> : <Navigate to="/login" />}
        />

        <Route
          path="/discharge-summary/:admissionId"
          element={user ? <DischargeSummaryView /> : <Navigate to="/login" />}
        />

        <Route
          path="/"
          element={
            <Navigate to={user ? (user.role === "admin" ? "/admin" : "/doctor") : "/login"} />
          }
        />
      </Routes>
    </>
  );
}

export default App;
