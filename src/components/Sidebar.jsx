import React from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  return (
    <div className="sidebar">
      <h4>Menu</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {role === "student" && (
          <>
            <button className="button secondary" onClick={() => navigate("/student/form")}>Submit Form</button>
            <button className="button secondary" onClick={() => navigate("/student")}>Student Home</button>
          </>
        )}
        {role === "faculty" && (
          <>
            <button className="button secondary" onClick={() => navigate("/faculty/dashboard")}>Students</button>
            <button className="button secondary" onClick={() => navigate("/retention")}>Retention</button>
          </>
        )}
      </div>
    </div>
  );
}
