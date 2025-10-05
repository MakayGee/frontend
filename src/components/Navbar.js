import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const role = user?.role;

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">LUCT Reporting</Link>
      </div>
      <div className="nav-right">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        {user && (
          <>
            <span className="user">Hi, {user.name}</span>
            <Link to={role === "student" ? "/student" : role === "lecturer" ? "/lecturer" : role === "prl" ? "/prl" : "/pl"}>
              Dashboard
            </Link>
            <button className="btn-logout" onClick={onLogout || (() => { localStorage.clear(); window.location.href = "/login"; })}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
