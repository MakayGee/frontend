import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

/* pages */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

/* student */
import StudentDashboard from "./pages/Student/StudentDashboard";
import Monitoring from "./pages/Student/Monitoring";
import Rating from "./pages/Student/Rating";

/* lecturer */
import LecturerDashboard from "./pages/Lecturer/LecturerDashboard";
import LecturerClasses from "./pages/Lecturer/Classes";
import LecturerReports from "./pages/Lecturer/Reports";
import LecturerMonitoring from "./pages/Lecturer/Monitoring";
import LecturerRating from "./pages/Lecturer/Rating";

/* PRL */
import PRLDashboard from "./pages/PRL/PRLDashboard";
import PRLCourses from "./pages/PRL/Courses";
import PRLReports from "./pages/PRL/Reports";
import PRLMonitoring from "./pages/PRL/Monitoring";
import PRLRating from "./pages/PRL/Rating";

/* PL */
import PLDashboard from "./pages/PL/PLDashboard";
import PLCourses from "./pages/PL/Courses";
import PLReports from "./pages/PL/Reports";
import PLMonitoring from "./pages/PL/Monitoring";
import PLClasses from "./pages/PL/Classes";
import PLLectures from "./pages/PL/Lectures";

/* Private route helper */
const Private = ({ children, user, roles }) => {
  if (!user) return <Navigate to="/login" replace />;
  if (roles && roles.length && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

export default function RoutesMain({ setUser, user }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/register" element={<Register />} />

      {/* Student */}
      <Route
        path="/student"
        element={
          <Private user={user} roles={["student"]}>
            <StudentDashboard />
          </Private>
        }
      />
      <Route
        path="/student/monitoring"
        element={
          <Private user={user} roles={["student"]}>
            <Monitoring />
          </Private>
        }
      />
      <Route
        path="/student/rating"
        element={
          <Private user={user} roles={["student"]}>
            <Rating />
          </Private>
        }
      />

      {/* Lecturer */}
      <Route
        path="/lecturer"
        element={
          <Private user={user} roles={["lecturer"]}>
            <LecturerDashboard />
          </Private>
        }
      />
      <Route
        path="/lecturer/classes"
        element={
          <Private user={user} roles={["lecturer"]}>
            <LecturerClasses />
          </Private>
        }
      />
      <Route
        path="/lecturer/reports"
        element={
          <Private user={user} roles={["lecturer"]}>
            <LecturerReports />
          </Private>
        }
      />
      <Route
        path="/lecturer/monitoring"
        element={
          <Private user={user} roles={["lecturer"]}>
            <LecturerMonitoring />
          </Private>
        }
      />
      <Route
        path="/lecturer/rating"
        element={
          <Private user={user} roles={["lecturer"]}>
            <LecturerRating />
          </Private>
        }
      />

      {/* PRL */}
      <Route
        path="/prl"
        element={
          <Private user={user} roles={["prl"]}>
            <PRLDashboard />
          </Private>
        }
      />
      <Route
        path="/prl/courses"
        element={
          <Private user={user} roles={["prl"]}>
            <PRLCourses />
          </Private>
        }
      />
      <Route
        path="/prl/reports"
        element={
          <Private user={user} roles={["prl"]}>
            <PRLReports />
          </Private>
        }
      />
      <Route
        path="/prl/monitoring"
        element={
          <Private user={user} roles={["prl"]}>
            <PRLMonitoring />
          </Private>
        }
      />
      <Route
        path="/prl/rating"
        element={
          <Private user={user} roles={["prl"]}>
            <PRLRating />
          </Private>
        }
      />

      {/* PL */}
      <Route
        path="/pl"
        element={
          <Private user={user} roles={["pl"]}>
            <PLDashboard />
          </Private>
        }
      />
      <Route
        path="/pl/courses"
        element={
          <Private user={user} roles={["pl"]}>
            <PLCourses />
          </Private>
        }
      />
      <Route
        path="/pl/reports"
        element={
          <Private user={user} roles={["pl"]}>
            <PLReports />
          </Private>
        }
      />
      <Route
        path="/pl/monitoring"
        element={
          <Private user={user} roles={["pl"]}>
            <PLMonitoring />
          </Private>
        }
      />
      <Route
        path="/pl/classes"
        element={
          <Private user={user} roles={["pl"]}>
            <PLClasses />
          </Private>
        }
      />
      <Route
        path="/pl/lectures"
        element={
          <Private user={user} roles={["pl"]}>
            <PLLectures />
          </Private>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
