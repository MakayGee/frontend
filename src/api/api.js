import axios from "axios";

const base = process.env.REACT_APP_API_URL || "http://localhost:5000";
const api = axios.create({
  baseURL: `${base}/api`,
  headers: { "Content-Type": "application/json" },
});

// helper to add auth header
export const authHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export default api;
