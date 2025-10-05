import React, { useEffect, useState } from "react";
import api, { authHeaders } from "../../api/api";

export default function LecturerRating() {
  const [ratings, setRatings] = useState([]);
  useEffect(() => {
    api.get("/lecturer/ratings", { headers: authHeaders() }).then(r => setRatings(r.data)).catch(()=>{});
  }, []);
  return (
    <div className="page">
      <h2>Ratings</h2>
      <ul>{ratings.map(rt => <li key={rt.id}>{rt.rating} — {rt.comment}</li>)}</ul>
    </div>
  );
}
