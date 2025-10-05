import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function PRLCourses() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    api.get("/prl/courses", { headers: authHeaders() }).then(r => setCourses(r.data)).catch(()=>{});
  }, []);
  return (
    <div className="page">
      <h2>Courses</h2>
      <ul>{courses.map(c => <li key={c.id}>{c.course_name} ({c.course_code})</li>)}</ul>
    </div>
  );
}
