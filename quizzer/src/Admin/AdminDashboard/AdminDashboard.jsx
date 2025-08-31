import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import UserManagement from "../components/UserManagement";
import "../styles/global.css";
import { FaUserGraduate, FaChalkboardTeacher, FaUsers } from "react-icons/fa";

export default function AdminDashboard() {
  const [view, setView] = useState("dashboard");
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    totalUsers: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/users");
      if (response.ok) {
        const users = await response.json();
        const teachers = users.filter(user => user.role === "TEACHER").length;
        const students = users.filter(user => user.role === "STUDENT").length;
        setStats({
          teachers,
          students,
          totalUsers: users.length
        });
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const handleUserChange = (users) => {
    const teachers = users.filter(user => user.role === "TEACHER").length;
    const students = users.filter(user => user.role === "STUDENT").length;
    setStats({
      teachers,
      students,
      totalUsers: users.length
    });
  };

  const renderContent = () => {
    if (view === "users") {
      return <UserManagement onUserChange={handleUserChange} />;
    }

    return (
      <>
        <h2 className="dashboard-title">Admin Dashboard</h2>
        <div className="card-container">
          <div className="stats">
            <div className="card teacher-card">
              <div className="card-icon">
                <FaChalkboardTeacher size={32} />
              </div>
              <div className="card-info">
                <p className="card-label">Total Teachers</p>
                <p className="card-value">{stats.teachers}</p>
              </div>
            </div>

            <div className="card student-card">
              <div className="card-icon">
                <FaUserGraduate size={32} />
              </div>
              <div className="card-info">
                <p className="card-label">Total Students</p>
                <p className="card-value">{stats.students}</p>
              </div>
            </div>

            <div className="card users-card">
              <div className="card-icon">
                <FaUsers size={32} />
              </div>
              <div className="card-info">
                <p className="card-label">Total Users</p>
                <p className="card-value">{stats.totalUsers}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => setView("users")}
            >
              Manage Users
            </button>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="admin-container">
      <Sidebar currentView={view} setView={setView} />
      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
}
