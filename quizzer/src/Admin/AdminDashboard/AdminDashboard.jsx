import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/global.css";
import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        <h2 className="dashboard-title">Admin Dashboard</h2>
        <div className="card-container">
          <div className="stats">
            <div className="card teacher-card">
              <div className="card-icon">
                <FaChalkboardTeacher size={32} />
              </div>
              <div className="card-info">
                <p className="card-label">Total Teachers</p>
                <p className="card-value">2</p>
              </div>
            </div>

            <div className="card student-card">
              <div className="card-icon">
                <FaUserGraduate size={32} />
              </div>
              <div className="card-info">
                <p className="card-label">Total Students</p>
                <p className="card-value">5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
