import React from "react";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  return (
    <div className="page">
      <h2>Student Dashboard</h2>
      <div className="grid">
        <Link to="/student/monitoring" className="card">Monitoring</Link>
        <Link to="/student/rating" className="card">Rate Lecture</Link>
      </div>
    </div>
  );
}
