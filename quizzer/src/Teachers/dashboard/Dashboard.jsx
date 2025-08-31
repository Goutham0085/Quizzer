import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Sidebar from "../sidebarT/sidebarT.jsx";

function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/quizzes");
      const data = await res.json();
      setQuizzes(data);
      
      // Load attempts for each quiz
      const attemptsData = {};
      for (const quiz of data) {
        try {
          const attemptRes = await fetch(`http://localhost:8080/api/quizzes/${quiz.id}/attempts`);
          if (attemptRes.ok) {
            const attempts = await attemptRes.json();
            attemptsData[quiz.id] = attempts;
          }
        } catch (err) {
          console.error(`Error loading attempts for quiz ${quiz.id}:`, err);
        }
      }
      setQuizAttempts(attemptsData);
    } catch (err) {
      console.error("Error loading quizzes:", err);
    }
  };

  const handleCreateQuiz = () => {
    navigate("/teacher/createnew");
  };

  const getQuizStats = (quizId) => {
    const attempts = quizAttempts[quizId] || [];
    if (attempts.length === 0) return "No attempts yet";
    
    const avgScore = attempts.reduce((sum, attempt) => sum + attempt.score, 0) / attempts.length;
    return `${attempts.length} attempts • Avg: ${avgScore.toFixed(1)}%`;
  };

  return (
    <div className="container">
      <Sidebar />

      <main className="main">
        <div className="header">
          <h2>My Quizzes</h2>
          <button className="create-btn" onClick={handleCreateQuiz}>
            + Create New Quiz
          </button>
        </div>

        <div className="quiz-list">
          {quizzes.length > 0 ? (
            quizzes.map((quiz, index) => (
              <div className="quiz-card" key={index}>
                <div className="quiz-info">
                  <h3>{quiz.title}</h3>
                  <p className="quiz-meta">
                    {quiz.subject} | {quiz.totalQuestions} Questions | {quiz.timeLimit} min
                  </p>
                  <p className="quiz-stats">
                    {getQuizStats(quiz.id)}
                  </p>
                  <p className="created-date">
                    Created: {new Date(quiz.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="quiz-actions">
                  <button 
                    className="view-btn"
                    onClick={() => navigate(`/teacher/results/${quiz.id}`)}
                  >
                    View Results ({(quizAttempts[quiz.id] || []).length})
                  </button>
                  <span className={`status-badge ${quiz.status}`}>
                    {quiz.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-quizzes">
              <h3>No quizzes found</h3>
              <p>Create your first quiz to get started!</p>
              <button className="create-btn" onClick={handleCreateQuiz}>
                + Create New Quiz
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
