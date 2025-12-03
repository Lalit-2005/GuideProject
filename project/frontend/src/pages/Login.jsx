import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [user, setUser] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

 const login = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("/login", user);
    localStorage.setItem("token", res.data);

    window.location.reload(); // refresh navbar
    navigate("/profile");
  } catch {
    setMsg("Invalid credentials");
  }
};

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-3">Login</h3>

      {msg && <p className="alert alert-danger">{msg}</p>}

      <form onSubmit={login}>
        <input
          className="form-control mb-2"
          placeholder="Email (username)"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Password"
          type="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button className="btn btn-success w-100 mt-2">Login</button>
      </form>
    </div>
  );
}
