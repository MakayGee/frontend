import React from "react";
import { Link } from "react-router-dom";

export default function PLDashboard() {
  return (
    <div className="page">
      <h2>PL Dashboard</h2>
      <div className="grid">
        <Link to="/pl/courses" className="card">Courses</Link>
        <Link to="/pl/reports" className="card">Reports</Link>
        <Link to="/pl/monitoring" className="card">Monitoring</Link>
        <Link to="/pl/classes" className="card">Classes</Link>
        <Link to="/pl/lectures" className="card">Lectures</Link>
      </div>
    </div>
  );
}
