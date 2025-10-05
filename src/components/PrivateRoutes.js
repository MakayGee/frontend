import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, user, roles }) {
  if (!user) return <Navigate to="/login" replace />;
  if (roles && roles.length && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
