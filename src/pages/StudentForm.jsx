import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { submitStudentForm } from "../api";

const initial = {
  email: "",
  name: "",
  age: "",
  gender: "",
  location: "",
  family_income: "",
  attendance_sem1: "",
  attendance_sem2: "",
  cgpa_sem1: "",
  cgpa_sem2: "",
  avg_cgpa: "",
  academic_risk: "",
  backlogs_sem1: "",
  backlogs_sem2: "",
  extracurricular: "",
  study_hours_per_week: "",
  part_time_job: "",
  stress_level: "",
  parents_education: "",
};

export default function StudentForm() {
  const [form, setForm] = useState(initial);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    // Basic validation: email and name required
    if (!form.email || !form.name) {
      setErr("Name and email are required.");
      return;
    }
    // Validate numeric ranges
    const attendanceOk = (v) => v === "" || (Number(v) >= 0 && Number(v) <= 100);
    const cgpaOk = (v) => v === "" || (Number(v) >= 0 && Number(v) <= 10);
    const riskOk = (v) => v === "" || (Number(v) >= 0 && Number(v) <= 10);
    if (!attendanceOk(form.attendance_sem1) || !attendanceOk(form.attendance_sem2)) {
      setErr("Attendance must be 0-100");
      return;
    }
    if (!cgpaOk(form.cgpa_sem1) || !cgpaOk(form.cgpa_sem2) || !cgpaOk(form.avg_cgpa)) {
      setErr("CGPA must be 0-10");
      return;
    }
    if (!riskOk(form.academic_risk)) {
      setErr("Academic risk must be 0-10");
      return;
    }

    // Convert types for backend
    const payload = { ...form };
    const numberFields = ["age","family_income","attendance_sem1","attendance_sem2","cgpa_sem1","cgpa_sem2","avg_cgpa","academic_risk","backlogs_sem1","backlogs_sem2","extracurricular","study_hours_per_week","part_time_job","stress_level"];
    numberFields.forEach((f) => {
      if (payload[f] === "") delete payload[f];
      else payload[f] = Number(payload[f]);
    });

    setLoading(true);
    try {
      const res = await submitStudentForm(payload);
      setMsg(res.status || "Submitted");
    } catch (e) {
      setErr(e?.detail || e?.message || "Failed to submit");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: 900 }}>
        <h2>Student Academic & Life Form</h2>
        <form onSubmit={handleSubmit}>
          {/* Email & Name first */}
          <div className="form-row">
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e)=>set("email", e.target.value)} required />
          </div>

          <div className="form-row">
            <label>Name</label>
            <input type="text" value={form.name} onChange={(e)=>set("name", e.target.value)} required />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-row">
              <label>Age</label>
              <input type="number" min="0" value={form.age} onChange={(e)=>set("age", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Gender</label>
              <select value={form.gender} onChange={(e)=>set("gender", e.target.value)}>
                <option value="">Select</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Other</option>
              </select>
            </div>

            <div className="form-row">
              <label>Class Section</label>
              <select value={form.class_section} onChange={(e)=>set("class_section", e.target.value)}>
                <option value="">Select</option>
                <option value={1}>A</option>
                <option value={0}>B</option>
              </select>
            </div>

            <div className="form-row">
              <label>Parents education</label>
              <select value={form.parents_education} onChange={(e)=>set("parents_education", e.target.value)}>
                <option value="">Select</option>
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="degree">Degree</option>
                <option value="master">Master</option>
                <option value="research">Research</option>
              </select>
            </div>

            <div className="form-row">
              <label>Attendance Sem 1 (%)</label>
              <input type="number" min="0" max="100" value={form.attendance_sem1} onChange={(e)=>set("attendance_sem1", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Attendance Sem 2 (%)</label>
              <input type="number" min="0" max="100" value={form.attendance_sem2} onChange={(e)=>set("attendance_sem2", e.target.value)} />
            </div>

            <div className="form-row">
              <label>CGPA Sem1 (0-10)</label>
              <input type="number" min="0" max="10" step="0.01" value={form.cgpa_sem1} onChange={(e)=>set("cgpa_sem1", e.target.value)} />
            </div>

            <div className="form-row">
              <label>CGPA Sem2 (0-10)</label>
              <input type="number" min="0" max="10" step="0.01" value={form.cgpa_sem2} onChange={(e)=>set("cgpa_sem2", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Average CGPA (0-10)</label>
              <input type="number" min="0" max="10" step="0.01" value={form.avg_cgpa} onChange={(e)=>set("avg_cgpa", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Academic risk (0-10)</label>
              <input type="number" min="0" max="10" value={form.academic_risk} onChange={(e)=>set("academic_risk", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Backlogs Sem1</label>
              <input type="number" min="0" value={form.backlogs_sem1} onChange={(e)=>set("backlogs_sem1", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Backlogs Sem2</label>
              <input type="number" min="0" value={form.backlogs_sem2} onChange={(e)=>set("backlogs_sem2", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Extracurricular (0/1)</label>
              <select value={form.extracurricular} onChange={(e)=>set("extracurricular", e.target.value)}>
                <option value="">Select</option>
                <option value={1}>Yes</option>
                <option value={0}>No</option>
              </select>
            </div>

            <div className="form-row">
              <label>Part-time job (0/1)</label>
              <select value={form.part_time_job} onChange={(e)=>set("part_time_job", e.target.value)}>
                <option value="">Select</option>
                <option value={1}>Yes</option>
                <option value={0}>No</option>
              </select>
            </div>

            <div className="form-row">
              <label>Study hours per week</label>
              <input type="number" min="0" value={form.study_hours_per_week} onChange={(e)=>set("study_hours_per_week", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Stress level (1-10)</label>
              <input type="number" min="1" max="10" value={form.stress_level} onChange={(e)=>set("stress_level", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Family income</label>
              <input type="number" min="0" step="0.01" value={form.family_income} onChange={(e)=>set("family_income", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Location</label>
              <input type="text" value={form.location} onChange={(e)=>set("location", e.target.value)} />
            </div>
          </div>

          {err && <div className="error">{err}</div>}
          {msg && <div className="success">{msg}</div>}

          <div style={{ marginTop: 12 }}>
            <button className="button" type="submit" disabled={loading}>{loading ? "Saving..." : "Submit Form"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
