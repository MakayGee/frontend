import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  useEffect(() => {
    api.get("/lecturer/classes", { headers: authHeaders() }).then(r => setClasses(r.data)).catch(()=>{});
  }, []);
  return (
    <div className="page">
      <h2>Your Classes</h2>
      <ul>
        {classes.map(c => <li key={c.id}>{c.class_name} — {c.venue} — {c.scheduled_time}</li>)}
      </ul>
    </div>
  );
}
