import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); setErr("");
    try {
      const res = await forgotPassword(email);
      // backend returns either "reset_link" when SMTP not configured or message
      setMsg(res.reset_link ? `Reset link (dev): ${res.reset_link}` : res.message || "Check your email");
      setTimeout(() => navigate("/login"), 2500);
    } catch (e) {
      setErr(e?.detail || "Error");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h3>Forgot Password</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <button className="button" type="submit">Send reset</button>
      </form>
      {msg && <div className="success" style={{ marginTop: 8 }}>{msg}</div>}
      {err && <div className="error" style={{ marginTop: 8 }}>{err}</div>}
    </div>
  );
}
