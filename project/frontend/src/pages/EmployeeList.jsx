import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function EmployeeList() {
  const [list, setList] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await API.get("/employees");
    setList(res.data);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete employee?")) return;
    await API.delete(`/employees/${id}`);
    load();
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">Employees</h3>

      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Code</th><th>Dept</th><th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.firstName} {e.lastName}</td>
              <td>{e.empCode}</td>
              <td>{e.department}</td>
              <td>
                <Link to={`/edit-employee/${e.id}`} className="btn btn-info btn-sm me-2">
                  Edit
                </Link>
                <button className="btn btn-danger btn-sm" onClick={() => remove(e.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
