import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../api";

export default function SignupPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setErr(""); setSuccess("");

    try {
      const body = role === "student"
        ? { username, email, password, name }
        : { email, password, name, department };
      await signupUser(role, body);
      setSuccess("Signup successful — redirecting to login...");
      setTimeout(() => navigate("/login"), 1200);
    } catch (e) {
      console.error(e);
      setErr(e?.detail || e?.message || "Signup failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <div className="form-row">
          <label>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
          </select>
        </div>

        {role === "student" && (
          <div className="form-row">
            <label>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
        )}

        <div className="form-row">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="form-row">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-row">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {role === "faculty" && (
          <div className="form-row">
            <label>Department</label>
            <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} />
          </div>
        )}

        {err && <div className="error">{err}</div>}
        {success && <div className="success">{success}</div>}

        <div style={{ marginTop: 12 }}>
          <button className="button" type="submit">Sign up</button>
        </div>
      </form>
    </div>
  );
}
