import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import SidebarT from "./Teachers/sidebarT/sidebarT.jsx";
import Dashboard from "./Teachers/dashboard/Dashboard.jsx";
import CreateQuiz from "./Teachers/createnew/createnew.jsx";
import ManageTeachers from "./Admin/manageteacher/ManageTeachers.jsx";
import ManageStudents from "./Admin/managestudent/ManageStudents.jsx";
import Result from "./Teachers/result/result.jsx";
import Login from "./Login/Login.jsx"; // 👈 Import your Login page
import AdminDashboard from "./Admin/AdminDashboard/AdminDashboard.jsx";
import SystemLogs from "./Admin/systemlogs/SystemLogs.jsx";
import "./App.css";
import Home from "./Home/HomePage.jsx"; 

const App = () => {
  const location = useLocation();

  // Hide sidebar on login page
  const hideSidebar =
    location.pathname === "/" || location.pathname === "/login";

  return (
    <div className="app-layout">
      {!hideSidebar && <SidebarT />}

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} /> {/* 👈
          <Route path="/" element={<Login />} /> {/* 👈 Set Login as default */}
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/createnew" element={<CreateQuiz />} />
          {/* Optional: Redirect unknown routes */}
          <Route path="/admin/teachers" element={<ManageTeachers />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/logs" element={<SystemLogs />} />
          <Route path="/AdminDashboard" element={<AdminDashboard />} />
          <Route path="/result" element={<Result />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
