// frontend/src/pages/StudentDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { fetchStudents, predictDropout } from "../api";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

// register chart components once
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predLoading, setPredLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");
  const [chartKey, setChartKey] = useState(0); // key to force remount of chart

  const loadStudent = async () => {
    setError("");
    setLoading(true);
    setStudent(null);

    try {
      // Fallback approach: fetch all students and find the one we need.
      const all = await fetchStudents();
      const s = all.find((st) => Number(st.id) === Number(id) || String(st.id) === String(id));
      if (!s) {
        setError("Student not found");
      } else {
        setStudent(s);
      }
    } catch (err) {
      console.error("Failed to load student:", err);
      setError(err?.detail || err?.message || "Failed to load student");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handlePredict = async () => {
    if (!student) return;
    setPredLoading(true);
    setPrediction(null);
    setError("");
    try {
      console.log("Requesting prediction for student id:", student.id);
      const res = await predictDropout(Number(student.id));
      console.log("Predict API response:", res);

      // normalize different possible shapes
      const prob =
        typeof res.probability === "number"
          ? res.probability
          : typeof res.prob === "number"
          ? res.prob
          : Number(res.probability || res.prob) || 0;

      const pred = {
        label: res.prediction ?? res.label ?? (prob > 0.5 ? "dropout" : "continue"),
        prob,
        risk: res.risk_level ?? res.risk ?? "N/A",
      };

      setPrediction(pred);
      // bump key so the Bar component is remounted fresh (prevents canvas reuse error)
      setChartKey((k) => k + 1);
    } catch (err) {
      console.error("Prediction failed", err);
      if (err?.detail === "Invalid credentials" || err?.status === 401) {
        setError("Unauthorized. Please login again.");
      } else {
        setError(err?.detail || err?.message || "Prediction failed");
      }
    } finally {
      setPredLoading(false);
    }
  };

  if (loading)
    return (
      <div>
        <Navbar />
        <div style={{ padding: 20 }}>Loading student info...</div>
      </div>
    );

  if (error)
    return (
      <div>
        <Navbar />
        <div style={{ padding: 20 }}>
          <p className="error">{error}</p>
          <button onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );

  if (!student)
    return (
      <div>
        <Navbar />
        <div style={{ padding: 20 }}>
          <p>Student not found.</p>
          <button onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div className="content" style={{ padding: 20 }}>
          <h2>Student Details - {student.name || student.username || student.email}</h2>

          <table className="table" style={{ maxWidth: 800 }}>
            <tbody>
              {Object.entries(student).map(
                ([k, v]) =>
                  k !== "password" && (
                    <tr key={k}>
                      <td style={{ width: 220 }}>
                        <strong>{k.replace(/_/g, " ")}</strong>
                      </td>
                      <td>{v === null || v === undefined || v === "" ? "—" : String(v)}</td>
                    </tr>
                  )
              )}
            </tbody>
          </table>

          <div style={{ marginTop: 16 }}>
            <button className="button" onClick={handlePredict} disabled={predLoading}>
              {predLoading ? "Predicting..." : "Predict Dropout"}
            </button>
          </div>

          {prediction && (
            <div style={{ marginTop: 20, maxWidth: 700 }}>
              <h3>Prediction Result</h3>
              <p>
                <strong>Dropout Prediction:</strong> {prediction.label}
              </p>
              <p>
                <strong>Probability:</strong> {(prediction.prob * 100).toFixed(2)}%
              </p>
              <p>
                <strong>Risk Level:</strong> {prediction.risk}
              </p>

              <Bar
                key={chartKey} // forces unmount/remount when key changes
                data={{
                  labels: ["Dropout Chance", "Continue Chance"],
                  datasets: [
                    {
                      label: "Probability",
                      data: [prediction.prob, 1 - prediction.prob],
                    },
                  ],
                }}
                options={{ indexAxis: "y", responsive: true, plugins: { legend: { display: false } } }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
