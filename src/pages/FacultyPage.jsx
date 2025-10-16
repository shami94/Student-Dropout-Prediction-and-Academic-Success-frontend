import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

export default function FacultyPage() {
  return (
    <div>
      <Navbar />
      <div className="content">
        <div className="container">
          <h2>Faculty Home</h2>
          <p className="small-muted">Use the sidebar to view students and make predictions.</p>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Link to="/faculty/dashboard"><button className="button">Open Dashboard</button></Link>
            <Link to="/retention"><button className="button secondary">Retention Summary</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
