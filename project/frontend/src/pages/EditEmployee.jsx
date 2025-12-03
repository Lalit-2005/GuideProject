import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await API.get(`/employees/${id}`);
    setEmp(res.data);
  };

  const update = async (e) => {
    e.preventDefault();
    await API.put(`/employees/${id}`, emp);
    alert("Updated Successfully");
    navigate("/employees");
  };

  if (!emp) return <p>Loading...</p>;

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h3 className="text-center mb-3">Edit Employee</h3>

      <form onSubmit={update}>
        {Object.keys(emp).map((key) =>
          key === "id" ? null : (
            <input
              key={key}
              className="form-control mb-2"
              value={emp[key]}
              onChange={(e) => setEmp({ ...emp, [key]: e.target.value })}
            />
          )
        )}

        <button className="btn btn-primary w-100">Update</button>
      </form>
    </div>
  );
}
