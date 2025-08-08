import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./sidebarS.css";

export default function SidebarS() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="top-section">
        <div className="logo">LOGO</div>

        <div className="profile">
          <img src="/profile.jpg" alt="Profile" className="profile-img" />
        </div>
      </div>

      <div className="menu-title">Student Portal</div>

      <Link
        to="/student/dashboard"
        className={`menu-item ${isActive("/student/dashboard") ? "active" : ""}`}
      >
        Home
      </Link>

      <Link
        to="/student/history"
        className={`menu-item ${isActive("/student/history") ? "active" : ""}`}
      >
        Quiz History
      </Link>

      <Link
        to="/student/report-issue"
        className={`menu-item ${isActive("/student/report-issue") ? "active" : ""}`}
      >
        Report Issue
      </Link>

      <Link
        to="/logout"
        className={`menu-item ${isActive("/logout") ? "active" : ""}`}
      >
        Logout
      </Link>
    </aside>
  );
}
