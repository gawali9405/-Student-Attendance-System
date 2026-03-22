import React from "react";

function AttendanceToggle({ isPresent, onMarkPresent, onMarkAbsent, disabled }) {
  return (
    <div className="attendance-toggle">
      <button
        type="button"
        className={isPresent ? "btn btn-present active" : "btn btn-present"}
        onClick={onMarkPresent}
        disabled={disabled}
      >
        Present
      </button>
      <button
        type="button"
        className={!isPresent ? "btn btn-absent active" : "btn btn-absent"}
        onClick={onMarkAbsent}
        disabled={disabled}
      >
        Absent
      </button>
    </div>
  );
}

export default AttendanceToggle;
