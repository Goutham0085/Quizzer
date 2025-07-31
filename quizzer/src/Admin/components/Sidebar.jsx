import React from "react";
import { NavLink } from "react-router-dom";
import "./sidebarT.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="top-section">
        <div className="logo">LOGO</div>
        <div className="profile">
          <img src="/profile.jpg" alt="Profile" className="profile-img" />
        </div>
      </div>

      <div className="menu-title">Admin Portal</div>

      <NavLink to="/AdminDashboard" end className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        Dashboard
      </NavLink>

      <NavLink to="/admin/teachers" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        Manage Teachers
      </NavLink>

      <NavLink to="/admin/students" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        Manage Students
      </NavLink>

      <NavLink to="/admin/logs" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        System Logs
      </NavLink>

      <NavLink to="/" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
        Logout
      </NavLink>
    </aside>
  );
}
