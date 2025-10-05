import React, { useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function LecturerReports() {
  const [form, setForm] = useState({
    class_id: "", week_of_reporting: "", date_of_lecture: "", topic_taught: "",
    learning_outcomes: "", recommendations: "", actual_students_present: ""
  });

  const change = e => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/lecturer/report", form, { headers: authHeaders() });
      alert("Report submitted");
      setForm({ class_id: "", week_of_reporting: "", date_of_lecture: "", topic_taught: "", learning_outcomes: "", recommendations: "", actual_students_present: "" });
    } catch (err) {
      alert("Error submitting");
    }
  };

  return (
    <div className="page">
      <h2>Submit Report</h2>
      <form onSubmit={submit} className="report-form">
        <input name="class_id" placeholder="Class ID" value={form.class_id} onChange={change} required />
        <input name="week_of_reporting" placeholder="Week" value={form.week_of_reporting} onChange={change} required />
        <input name="date_of_lecture" type="date" value={form.date_of_lecture} onChange={change} required />
        <input name="topic_taught" placeholder="Topic" value={form.topic_taught} onChange={change} required />
        <textarea name="learning_outcomes" placeholder="Learning outcomes" value={form.learning_outcomes} onChange={change} />
        <textarea name="recommendations" placeholder="Recommendations" value={form.recommendations} onChange={change} />
        <input name="actual_students_present" type="number" placeholder="Students present" value={form.actual_students_present} onChange={change} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
