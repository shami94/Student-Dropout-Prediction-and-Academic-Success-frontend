// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import StudentPage from "./pages/StudentPage";
import StudentForm from "./pages/StudentForm";
import StudentDetails from "./pages/StudentDetails";

import FacultyPage from "./pages/FacultyPage";
import FacultyDashboard from "./pages/FacultyDashboard";
import RetentionPage from "./pages/RetentionPage";

import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Student routes */}
        <Route
          path="/student/form"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentPage />
            </ProtectedRoute>
          }
        />

        {/* Faculty routes */}
        <Route
          path="/faculty/dashboard"
          element={
            <ProtectedRoute allowedRole="faculty">
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty/home"
          element={
            <ProtectedRoute allowedRole="faculty">
              <FacultyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty/student/:id"
          element={
            <ProtectedRoute allowedRole="faculty">
              <StudentDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/retention"
          element={
            <ProtectedRoute allowedRole="faculty">
              <RetentionPage />
            </ProtectedRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
