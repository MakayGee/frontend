import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import RoutesMain from "./routes";
import Navbar from "./components/Navbar";

export default function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    // keep user in sync if stored differently
    const raw = localStorage.getItem("user");
    if (raw && !user) setUser(JSON.parse(raw));
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <RoutesMain setUser={setUser} user={user} />
      </div>
    </Router>
  );
}
