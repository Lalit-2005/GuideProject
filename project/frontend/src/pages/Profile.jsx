import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/profile");
        setMessage(res.data);
      } catch {
        alert("Unauthorized");
        navigate("/login");
      }
    }
    load();
  }, []);

  return (
    <div className="container mt-5 text-center">
      <h3>Profile</h3>
      <p>{message}</p>
    </div>
  );
}
