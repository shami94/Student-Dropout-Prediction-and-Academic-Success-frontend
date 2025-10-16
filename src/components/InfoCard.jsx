import React from "react";

export default function InfoCard({ title, content }) {
  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: 12, boxShadow: "0 6px 14px rgba(0,0,0,0.04)", marginRight:12, minWidth: 160 }}>
      <div style={{ fontSize: 13, color: "#6b7280" }}>{title}</div>
      <div style={{ fontSize: 20, fontWeight: 700, marginTop:6 }}>{content}</div>
    </div>
  );
}
