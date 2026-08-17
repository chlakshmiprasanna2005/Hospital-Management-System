import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Hospital Care & Discharge System</h2>
      {user ? (
        <div className="nav-links">
          {user.role === "doctor" && <Link to="/doctor">My Patients</Link>}
          {user.role === "admin" && <Link to="/admin">All Admissions</Link>}
          {(user.role === "admin" || user.role === "doctor") && (
            <Link to="/admit">Admit Patient</Link>
          )}
          <span>Hi, {user.name} ({user.role})</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
