import React from "react";
import "./sidebarT.css";
import { useLocation, Link, useNavigate } from "react-router-dom";

export default function SidebarT() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    // Clear any auth tokens if you have them
    // localStorage.removeItem("token");
    navigate("/login");
  };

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
        to="/teacher/dashboard"
        className={`menu-item ${isActive("/teacher/dashboard") ? "active" : ""}`}
      >
        Home
      </Link>

      <Link
        to="/teacher/createnew"
        className={`menu-item ${isActive("/teacher/createnew") ? "active" : ""}`}
      >
        Create Quiz
      </Link>

      <Link
        to="/teacher/result"
        className={`menu-item ${isActive("/teacher/result") ? "active" : ""}`}
      >
        Result & Grading
      </Link>

      <button onClick={handleLogout} className="menu-item logout-btn">
        Logout
      </button>
    </aside>
  );
}
