import React from "react";
import { Link } from "react-router-dom";

export default function LecturerDashboard() {
  return (
    <div className="page">
      <h2>Lecturer Dashboard</h2>
      <div className="grid">
        <Link to="/lecturer/classes" className="card">Classes</Link>
        <Link to="/lecturer/reports" className="card">Submit Report</Link>
        <Link to="/lecturer/monitoring" className="card">Monitoring</Link>
        <Link to="/lecturer/rating" className="card">Ratings</Link>
      </div>
    </div>
  );
}
