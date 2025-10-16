import axios from "axios";

const BASE_URL = "/api";
const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Add token automatically to protected routes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth functions
// auth part of api.js
export const loginUser = async (role, payload) => {
  try {
    const endpoint = role === "student" ? "/student/login" : "/faculty/login";
    // send only email & password (no extra fields)
    const body = { email: payload.email, password: payload.password };
    const res = await api.post(endpoint, body);
    return res.data; // { status: "success", student_id/... , access_token? }
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};


export const signupUser = async (role, body) => {
  try {
    const endpoint = role === "student" ? "/student/signup" : "/faculty/signup";
    const res = await api.post(endpoint, body);
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

export const forgotPassword = async (email) => {
  try {
    const res = await api.post("/forgot-password", { email });
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

export const resetPassword = async (token, password) => {
  try {
    const res = await api.post("/reset-password", { token, password });
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

// ---------------------
// Student
// ---------------------
export const submitStudentForm = async (data) => {
  try {
    const res = await api.post("/student/submit", data);
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

export const fetchStudents = async () => {
  try {
    const res = await api.get("/faculty/students");
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

export const predictDropout = async (studentIdOrObj) => {
  try {
    let payload;
    if (typeof studentIdOrObj === "number" || /^[0-9]+$/.test(String(studentIdOrObj))) {
      payload = { student_id: Number(studentIdOrObj) };
    } else payload = studentIdOrObj;
    const res = await api.post("/predict/student", payload);
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

// ---------------------
// Retention
// ---------------------
export const fetchRetentionData = async () => {
  try {
    const res = await api.get("/retention/summary");
    return res.data;
  } catch (err) {
    if (err.response && err.response.data) throw err.response.data;
    throw { detail: err.message || "Network error" };
  }
};

export default api;
