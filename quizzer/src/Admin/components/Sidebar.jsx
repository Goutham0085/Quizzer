import React from "react";
import { NavLink } from "react-router-dom";
import "./sidebarT.css";

export default function Sidebar({ currentView, setView }) {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <aside className="sidebar">
      <div className="top-section">
        <div className="logo">QUIZZER</div>
        <div className="profile">
          <div className="profile-text">Admin</div>
        </div>
      </div>

      <div className="menu-title">Admin Portal</div>

      <div 
        className={`menu-item ${currentView === "dashboard" ? "active" : ""}`}
        onClick={() => setView("dashboard")}
      >
        Dashboard
      </div>

      <div 
        className={`menu-item ${currentView === "users" ? "active" : ""}`}
        onClick={() => setView("users")}
      >
        Manage Users
      </div>

      <NavLink to="/admin/logs" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        System Logs
      </NavLink>

      <div className="menu-item" onClick={handleLogout}>
        Logout
      </div>
    </aside>
  );
}
