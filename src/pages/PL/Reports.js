import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function PLReports() {
  const [reports, setReports] = useState([]);
  useEffect(() => {
    api.get("/pl/reports", { headers: authHeaders() }).then(r => setReports(r.data)).catch(()=>{});
  }, []);
  return (
    <div className="page">
      <h2>PL — Reviewed Reports</h2>
      {reports.map(r => <div key={r.id} className="report-card"><p>{r.topic_taught}</p><p>Status: {r.status}</p></div>)}
    </div>
  );
}
