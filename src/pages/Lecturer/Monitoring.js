import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function LecturerMonitoring() {
  const [reports, setReports] = useState([]);
  useEffect(() => {
    api.get("/lecturer/myreports", { headers: authHeaders() }).then(r => setReports(r.data)).catch(()=>{});
  }, []);
  return (
    <div className="page">
      <h2>Your Reports</h2>
      {reports.map(r => (
        <div key={r.id} className="report-card">
          <p><strong>Week:</strong> {r.week_of_reporting}</p>
          <p><strong>Topic:</strong> {r.topic_taught}</p>
          <p><strong>Date:</strong> {r.date_of_lecture}</p>
        </div>
      ))}
    </div>
  );
}
