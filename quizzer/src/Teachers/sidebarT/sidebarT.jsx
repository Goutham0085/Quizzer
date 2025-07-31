import React from "react";
import "./sidebarT.css";
import { useLocation, Link } from "react-router-dom";

export default function SidebarT() {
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

      <div className="menu-title">Teacher Portal</div>

      <Link
        to="/dashboard"
        className={`menu-item ${isActive("/dashboard") ? "active" : ""}`}
      >
        Home
      </Link>

      <Link
        to="/createnew"
        className={`menu-item ${isActive("/createnew") ? "active" : ""}`}
      >
        Create Quiz
      </Link>

      <Link
        to="/result"
        className={`menu-item ${isActive("/result") ? "active" : ""}`}
      >
        Result & Grading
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
