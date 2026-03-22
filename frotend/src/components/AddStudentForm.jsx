import React, { useState } from "react";
import axios from "axios";

function AddStudentForm({ fetchStudents }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!name.trim() || !rollNo.trim()) {
      setError("Name and roll number are required");
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post("http://localhost:5000/api/students", {
        name: name.trim(),
        rollNo: rollNo.trim()
      });

      setName("");
      setRollNo("");
      fetchStudents();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to add student");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Add Student</h2>
      </div>
      <div className="card-body">
        <form className="form form-inline" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="label">Student Name</label>
            <input
              className="input"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="label">Roll No</label>
            <input
              className="input"
              placeholder="Enter roll number"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Student"}
            </button>
          </div>
          {error ? <div className="error">{error}</div> : null}
        </form>
      </div>
    </div>
  );
}

export default AddStudentForm;