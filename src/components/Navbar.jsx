import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user_id");
    navigate("/login");
  };

  return (
    <div className="nav" style={{ justifyContent: "space-between" }}>
      <div>
        <strong>Student Retention</strong>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {role === "student" && <button className="button secondary" onClick={() => navigate("/student/form")}>Fill Form</button>}
        {role === "faculty" && <button className="button secondary" onClick={() => navigate("/faculty/dashboard")}>Dashboard</button>}
        <button className="button" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
