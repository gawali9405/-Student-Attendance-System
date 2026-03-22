import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudentForm from "./components/AddStudentForm";
import StudentList from "./components/StudentList";
import AttendanceSummary from "./components/AttendanceSummary";

function App() {
  const [students, setStudents] = useState([]);
  const [isTeacherLoggedIn, setIsTeacherLoggedIn] = useState(false);
  const [teacherUsername, setTeacherUsername] = useState("");
  const [teacherPassword, setTeacherPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    if (!teacherUsername.trim() || !teacherPassword.trim()) {
      setLoginError("Username and password are required");
      return;
    }

    setIsTeacherLoggedIn(true);
    setTeacherPassword("");
  };

  const handleLogout = () => {
    setIsTeacherLoggedIn(false);
    setTeacherUsername("");
    setTeacherPassword("");
    setLoginError("");
  };

  return (
    <div className="page">
      {!isTeacherLoggedIn ? (
        <div className="auth-card">
          <div className="card-header">
            <h1 className="app-title">Teacher Login</h1>
          </div>
          <div className="card-body">
            <form className="form" onSubmit={handleTeacherLogin}>
              <div className="form-row">
                <label className="label">Username</label>
                <input
                  className="input"
                  value={teacherUsername}
                  onChange={(e) => setTeacherUsername(e.target.value)}
                  placeholder="Enter username"
                />
              </div>
              <div className="form-row">
                <label className="label">Password</label>
                <input
                  className="input"
                  type="password"
                  value={teacherPassword}
                  onChange={(e) => setTeacherPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </div>
              {loginError ? <div className="error">{loginError}</div> : null}
              <button type="submit" className="btn btn-primary">
                Login
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="app-shell">
          <div className="topbar">
            <div className="topbar-title">Student Management Application</div>
            <button type="button" className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className="content">
            <AttendanceSummary students={students} />
            <AddStudentForm fetchStudents={fetchStudents} />
            <StudentList students={students} fetchStudents={fetchStudents} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;