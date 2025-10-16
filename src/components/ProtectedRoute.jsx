import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRole, children }) => {
  const token = localStorage.getItem("access_token");
  const role = localStorage.getItem("role")?.toLowerCase(); // normalize

  // If no token or role mismatch, redirect to login
  if (!token || role !== allowedRole.toLowerCase()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
