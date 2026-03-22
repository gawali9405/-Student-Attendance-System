import React from "react";

function AttendanceSummary({ students }) {
  const total = students.length;
  const present = students.filter((s) => s.isPresent).length;
  const absent = total - present;

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Attendance Summary</h2>
      </div>
      <div className="card-body">
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-label">Total Students</div>
            <div className="summary-value">{total}</div>
          </div>
          <div className="summary-item summary-present">
            <div className="summary-label">Present</div>
            <div className="summary-value">{present}</div>
          </div>
          <div className="summary-item summary-absent">
            <div className="summary-label">Absent</div>
            <div className="summary-value">{absent}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AttendanceSummary;