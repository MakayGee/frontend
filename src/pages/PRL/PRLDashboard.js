import React from "react";
import { Link } from "react-router-dom";

export default function PRLDashboard() {
  return (
    <div className="page">
      <h2>PRL Dashboard</h2>
      <div className="grid">
        <Link to="/prl/courses" className="card">Courses</Link>
        <Link to="/prl/reports" className="card">Reports</Link>
        <Link to="/prl/monitoring" className="card">Monitoring</Link>
        <Link to="/prl/rating" className="card">Ratings</Link>
      </div>
    </div>
  );
}
