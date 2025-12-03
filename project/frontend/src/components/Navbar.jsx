import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h4 className="text-white">Employee Manager</h4>

      <div>

        {/* BEFORE LOGIN */}
        {!loggedIn && (
          <>
            <Link to="/register-employee" className="btn btn-light me-2">Register</Link>
            <Link to="/login" className="btn btn-success">Login</Link>
          </>
        )}

        {/* AFTER LOGIN */}
        {loggedIn && (
          <>
            <Link to="/profile" className="btn btn-light me-2">Profile</Link>
           
            <Link to="/employees" className="btn btn-light me-2">Employees</Link>

            <button className="btn btn-danger" onClick={logout}>
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}
