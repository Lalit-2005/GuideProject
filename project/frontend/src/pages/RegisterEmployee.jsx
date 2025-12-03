import { useState, useRef } from "react";
import API from "../api";

export default function RegisterEmployee() {
  const formRef = useRef(null);

  const [emp, setEmp] = useState({
    firstName: "",
    lastName: "",
    empCode: "",
    gender: "",
    location: "",
    department: "",
    dob: "",
    employmentStatus: "",
    email: "",
    startDate: "",
    jobTitle: "",
  });

  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  const fields = Object.keys(emp);
  const firstErrorField = fields.find((f) => errors[f]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmp((prev) => ({ ...prev, [name]: value }));
  };

  const validate = async () => {
    let newErrors = {};

    fields.forEach((field) => {
      if (!emp[field].trim()) {
        newErrors[field] = `${field} is required`;
      }
    });

    const nameRegex = /^[A-Za-z ]+$/;

    if (emp.firstName && !nameRegex.test(emp.firstName)) {
      newErrors.firstName = "First name must contain only letters";
    }

    if (emp.lastName && !nameRegex.test(emp.lastName)) {
      newErrors.lastName = "Last name must contain only letters";
    }

    if (emp.empCode && !/^\d+$/.test(emp.empCode)) {
      newErrors.empCode = "Employee Code must contain digits only";
    }

    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (emp.email && !emailRegex.test(emp.email)) {
      newErrors.email = "Invalid email format";
    }

    if (emp.dob) {
      const dobDate = new Date(emp.dob);
      const today = new Date();
      const age =
        today.getFullYear() - dobDate.getFullYear() -
        (today < new Date(today.getFullYear(), dobDate.getMonth(), dobDate.getDate()) ? 1 : 0);

      if (age < 18) {
        newErrors.dob = "Employee must be at least 18 years old";
      }
    }

    if (!newErrors.empCode && emp.empCode.trim()) {
      try {
        const res = await API.get(`/check-empcode/${emp.empCode}`);
        if (res.data.exists) {
          newErrors.empCode = "Employee Code already exists";
        }
      } catch {}
    }

    setErrors(newErrors);
    return newErrors;
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    const validationErrors = await validate();

    if (Object.keys(validationErrors).length > 0) {
      const firstError = Object.keys(validationErrors)[0];
      formRef.current
        .querySelector(`[name="${firstError}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    try {
      await API.post("/register-employee", emp);
      setMsg("Employee Registered Successfully!");

      setEmp({
        firstName: "",
        lastName: "",
        empCode: "",
        gender: "",
        location: "",
        department: "",
        dob: "",
        employmentStatus: "",
        email: "",
        startDate: "",
        jobTitle: "",
      });

      setErrors({});
    } catch (err) {
      setMsg("Error: " + err.response?.data?.message);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h3 className="mb-3 text-center">Register Employee</h3>

      {msg && <p className="alert alert-info">{msg}</p>}

      <form onSubmit={submit} ref={formRef}>

        {/* Auto-generated fields except dropdown ones */}
        {fields
          .filter(
            (key) =>
              !["gender", "location", "department", "employmentStatus"].includes(key)
          )
          .map((key) => (
            <div key={key} className="mb-3">
              <label className="form-label text-capitalize">{key}</label>

              <input
                type={key === "dob" || key === "startDate" ? "date" : "text"}
                name={key}
                disabled={
                  firstErrorField &&
                  fields.indexOf(key) > fields.indexOf(firstErrorField)
                }
                className={`form-control ${errors[key] ? "is-invalid" : ""}`}
                placeholder={key}
                value={emp[key]}
                onChange={handleChange}
              />

              {errors[key] && <div className="invalid-feedback">{errors[key]}</div>}
            </div>
          ))}

        {/* GENDER */}
        <div className="mb-3">
          <label className="form-label">Gender</label>
          <select
            name="gender"
            disabled={
              firstErrorField &&
              fields.indexOf("gender") > fields.indexOf(firstErrorField)
            }
            className={`form-control ${errors.gender ? "is-invalid" : ""}`}
            value={emp.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
        </div>

        {/* LOCATION */}
        <div className="mb-3">
          <label className="form-label">Location</label>
          <select
            name="location"
            disabled={
              firstErrorField &&
              fields.indexOf("location") > fields.indexOf(firstErrorField)
            }
            className={`form-control ${errors.location ? "is-invalid" : ""}`}
            value={emp.location}
            onChange={handleChange}
          >
            <option value="">Select Location</option>
            <option value="Noida">Noida</option>
            <option value="Sydney">Sydney</option>
            <option value="Romania">Romania</option>
          </select>
          {errors.location && <div className="invalid-feedback">{errors.location}</div>}
        </div>

        {/* EMPLOYMENT STATUS */}
        <div className="mb-3">
          <label className="form-label">Employment Status</label>
          <select
            name="employmentStatus"
            disabled={
              firstErrorField &&
              fields.indexOf("employmentStatus") > fields.indexOf(firstErrorField)
            }
            className={`form-control ${errors.employmentStatus ? "is-invalid" : ""}`}
            value={emp.employmentStatus}
            onChange={handleChange}
          >
            <option value="">Select Status</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
          </select>

          {errors.employmentStatus && (
            <div className="invalid-feedback">{errors.employmentStatus}</div>
          )}
        </div>

        {/* DEPARTMENT */}
        <div className="mb-3">
          <label className="form-label">Department</label>
          <select
            name="department"
            disabled={
              firstErrorField &&
              fields.indexOf("department") > fields.indexOf(firstErrorField)
            }
            className={`form-control ${errors.department ? "is-invalid" : ""}`}
            value={emp.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="HR">HR</option>
            <option value="Engineering">Engineering</option>
            <option value="Sales">Sales</option>
            <option value="Finance">Finance</option>
          </select>
          {errors.department && <div className="invalid-feedback">{errors.department}</div>}
        </div>

        <button className="btn btn-primary w-100 mt-2">Register</button>
      </form>
    </div>
  );
}
