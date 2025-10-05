import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function Monitoring() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/student/courses", { headers: authHeaders() });
        setItems(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);
  return (
    <div className="page">
      <h2>Monitoring</h2>
      <table className="table">
        <thead><tr><th>Course</th><th>Faculty</th></tr></thead>
        <tbody>{items.map(c => <tr key={c.id}><td>{c.course_name}</td><td>{c.faculty_name}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
