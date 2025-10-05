import React, { useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function Rating() {
  const [courseId, setCourseId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/student/rate", { courseId, rating, comment }, { headers: authHeaders() });
      alert("Rating submitted");
      setCourseId(""); setRating(5); setComment("");
    } catch (err) {
      alert("Error submitting rating");
    }
  };

  return (
    <div className="page">
      <h2>Rate Lecturer / Course</h2>
      <form onSubmit={submit} className="auth-form">
        <input value={courseId} onChange={e=>setCourseId(e.target.value)} placeholder="Course ID" required />
        <input type="number" value={rating} min={1} max={5} onChange={e=>setRating(e.target.value)} />
        <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Comment"></textarea>
        <button type="submit">Submit Rating</button>
      </form>
    </div>
  );
}
