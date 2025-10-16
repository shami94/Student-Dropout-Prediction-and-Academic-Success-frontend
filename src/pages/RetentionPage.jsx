import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { fetchRetentionData } from "../api";

export default function RetentionPage() {
  const [ret, setRet] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchRetentionData();
        setRet(data);
      } catch (e) {
        setErr(e?.detail || e?.message || "Failed");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div className="content">
          <div className="container">
            <h2>Retention Summary</h2>
            {loading ? <p>Loading...</p> : null}
            {err && <div className="error">{err}</div>}
            {ret && (
              <div>
                <p>Total students: {ret.total_students}</p>
                <p>Dropouts: {ret.dropouts}</p>
                <p>Active: {ret.active}</p>
                <p>Avg CGPA: {ret.avg_cgpa?.toFixed?.(2) ?? ret.avg_cgpa}</p>
                <p>Avg Attendance: {ret.avg_attendance ?? "N/A"}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
