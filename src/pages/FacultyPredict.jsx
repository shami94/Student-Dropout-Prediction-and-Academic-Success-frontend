import React, { useState } from "react";
import { predictDropout } from "../api";

const FacultyPredict = () => {
  const [studentId, setStudentId] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await predictDropout(studentId);
      setPrediction(result.prediction);
    } catch (err) {
      console.error(err);
      alert("Prediction failed. Check student ID.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto", padding: 20 }}>
      <h2>Faculty Dropout Prediction</h2>
      <form onSubmit={handlePredict} style={{ display: "flex", gap: 10, flexDirection: "column" }}>
        <input
          placeholder="Enter Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </form>

      {prediction && (
        <div style={{ marginTop: 20, padding: 10, border: "1px solid gray" }}>
          <strong>Prediction Result:</strong> {prediction}
        </div>
      )}
    </div>
  );
};

export default FacultyPredict;
