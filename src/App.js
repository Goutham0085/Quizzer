import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import QuizAttempt from './components/QuizAttempt';
import QuizHistory from './components/QuizHistory';
import ReportIssue from './components/ReportIssue';
import './App.css';

function App() {
  return (
    <div className="app">
      <Router>
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/attempt/:quizId" element={<QuizAttempt />} />
            <Route path="/history" element={<QuizHistory />} />
            <Route path="/report-issue" element={<ReportIssue />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
