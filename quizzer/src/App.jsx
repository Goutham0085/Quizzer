import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Sidebars
import SidebarT from "./Teachers/sidebarT/sidebarT.jsx";
import SidebarS from "./Students/components/SidebarS.jsx";

// Teacher pages
import Dashboard from "./Teachers/dashboard/Dashboard.jsx";
import CreateQuiz from "./Teachers/createnew/createnew.jsx";
import Result from "./Teachers/result/result.jsx";
import QuizResults from "./Teachers/results/QuizResults.jsx";

// Admin pages
import ManageTeachers from "./Admin/manageteacher/ManageTeachers.jsx";
import ManageStudents from "./Admin/managestudent/ManageStudents.jsx";
import AdminDashboard from "./Admin/AdminDashboard/AdminDashboard.jsx";
import SystemLogs from "./Admin/systemlogs/SystemLogs.jsx";

// Student pages
import DashboardS from "./Students/components/Dashboard";
import QuizHistory from "./Students/components/QuizHistory.jsx";
import ReportIssue from "./Students/components/ReportIssue.jsx";
import QuizAttemptPage from "./Students/components/QuizAttemptPage.jsx";

// Common pages
import Login from "./Login/Login.jsx";
import Home from "./Home/HomePage.jsx";
import Contact from "./Contact/Contact.jsx";

import "./App.css";

const App = () => {
  const location = useLocation();

  // Determine which sidebar to show
  let SidebarComponent = null;
  if (location.pathname.startsWith("/teacher")) {
    SidebarComponent = SidebarT;
  } else if (location.pathname.startsWith("/student")) {
    SidebarComponent = SidebarS;
  }

  // Hide sidebar for login, home, and contact
  const hideSidebar =
    location.pathname === "/" || location.pathname === "/login" || location.pathname === "/contact";

  return (
    <div className="app-layout">
      {!hideSidebar && SidebarComponent && <SidebarComponent />}

      <div className="content">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />

          {/* Redirect base teacher/admin paths to their dashboards */}
          <Route path="/teacher" element={<Navigate to="/teacher/dashboard" />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />

          {/* Student routes */}
          <Route path="/student/dashboard" element={<DashboardS />} />
          <Route path="/student/history" element={<QuizHistory />} />
          <Route path="/student/report-issue" element={<ReportIssue />} />
          <Route path="/attempt/:quizId" element={<QuizAttemptPage />} />

          {/* Teacher routes */}
          <Route path="/teacher/dashboard" element={<Dashboard />} />
          <Route path="/teacher/createnew" element={<CreateQuiz />} />
          <Route path="/teacher/result" element={<Result />} />
          <Route path="/teacher/results/:quizId" element={<QuizResults />} />

          {/* Admin routes */}
          <Route path="/admin/teachers" element={<ManageTeachers />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/logs" element={<SystemLogs />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
