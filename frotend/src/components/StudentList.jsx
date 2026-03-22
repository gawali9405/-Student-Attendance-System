import React from "react";
import axios from "axios";
import AttendanceToggle from "./AttendanceToggle";

function StudentList({ students, fetchStudents }) {
  const setAttendance = async (id, isPresent) => {
    await axios.put(`http://localhost:5000/api/students/${id}/attendance`, {
      isPresent
    });
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Students List</h2>
      </div>
      <div className="card-body">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.rollNo}</td>
                  <td>
                    <span className={s.isPresent ? "badge badge-present" : "badge badge-absent"}>
                      {s.isPresent ? "Present" : "Absent"}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <AttendanceToggle
                      isPresent={!!s.isPresent}
                      onMarkPresent={() => setAttendance(s._id, true)}
                      onMarkAbsent={() => setAttendance(s._id, false)}
                    />
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => deleteStudent(s._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentList;