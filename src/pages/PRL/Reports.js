import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function PRLReports() {
  const [reports, setReports] = useState([]);
  useEffect(() => {
    api.get("/prl/reports", { headers: authHeaders() }).then(r => setReports(r.data)).catch(()=>{});
  }, []);

  const markReviewed = async (id) => {
    await api.put(`/prl/reports/${id}/review`, {}, { headers: authHeaders() });
    setReports(reports.filter(r => r.id !== id));
    alert("Marked reviewed");
  };

  return (
    <div className="page">
      <h2>PRL — Pending Reports</h2>
      {reports.map(r => (
        <div className="report-card" key={r.id}>
          <p><b>Lecturer:</b> {r.lecturerName || r.lecturer_id}</p>
          <p><b>Week:</b> {r.week_of_reporting}</p>
          <button onClick={() => markReviewed(r.id)}>Mark Reviewed</button>
        </div>
      ))}
    </div>
  );
}
