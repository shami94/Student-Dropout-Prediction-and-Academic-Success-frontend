// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student"); // default role
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const res = await loginUser(role, { email, password });
      
      // Save token if backend returns it
      if (res.status === "success" && res.access_token) {
  localStorage.setItem("access_token", res.access_token);
  localStorage.setItem("role", role);
  navigate(role === "student" ? "/student/form" : "/faculty/dashboard");
}

    } catch (error) {
      console.error(error);
      setErr(error.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          padding: 24,
          backgroundColor: "#fff",
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          width: 320,
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 16 }}>Login</h2>

        <form onSubmit={handleLogin}>
          {/* Role selector */}
          <div style={{ marginBottom: 12 }}>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: "100%", padding: 8, borderRadius: 4 }}
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>
          </div>

          {/* Email */}
          <div style={{ marginBottom: 12 }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 12 }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </div>

          {/* Forgot password */}
          <div style={{ textAlign: "right", marginBottom: 16 }}>
            <a href="/forgot-password" style={{ fontSize: 12 }}>
              Forgot Password?
            </a>
          </div>

          {/* Error message */}
          {err && <p style={{ color: "red", fontSize: 12, marginBottom: 12 }}>{err}</p>}

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: 10,
              backgroundColor: "#4da6ff",
              color: "#fff",
              fontWeight: "bold",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Sign up option */}
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{ color: "#4da6ff", cursor: "pointer", fontWeight: "bold" }}
          >
            Sign Up
          </span>
        </div>
      </div>
    </div>
  );
}
