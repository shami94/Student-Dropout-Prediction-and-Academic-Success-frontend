import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../api";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await resetPassword(token, password);
      alert("Password reset successful");
      navigate("/login");
    } catch (e) {
      setErr(e?.detail || e?.message || "Failed to reset password");
    }
  };

  if (!token) return <div className="container">Invalid or missing token</div>;

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h3>Reset password</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>New password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {err && <div className="error">{err}</div>}
        <button className="button" type="submit">Reset</button>
      </form>
    </div>
  );
}
