import React from "react";
import Navbar from "../components/Navbar";

export default function StudentPage() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Student Home</h2>
        <p className="small-muted">Use the menu to fill your form. Faculty will view predictions.</p>
      </div>
    </div>
  );
}
