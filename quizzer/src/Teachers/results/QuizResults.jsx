import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../sidebarT/sidebarT.jsx";
import "./result.css";

function QuizResults() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizAndAttempts();
  }, [quizId]);

  const loadQuizAndAttempts = async () => {
    try {
      // Load quiz details
      const quizRes = await fetch(`http://localhost:8080/api/quizzes/${quizId}`);
      if (quizRes.ok) {
        const quizData = await quizRes.json();
        setQuiz(quizData);
      }

      // Load attempts
      const attemptsRes = await fetch(`http://localhost:8080/api/quizzes/${quizId}/attempts`);
      if (attemptsRes.ok) {
        const attemptsData = await attemptsRes.json();
        setAttempts(attemptsData);
      }
    } catch (error) {
      console.error("Error loading quiz results:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatistics = () => {
    if (attempts.length === 0) return null;

    const scores = attempts.map(attempt => attempt.score);
    const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);
    
    const passCount = scores.filter(score => score >= 60).length;
    const passRate = (passCount / scores.length) * 100;

    return {
      totalAttempts: attempts.length,
      avgScore: avgScore.toFixed(1),
      maxScore,
      minScore,
      passRate: passRate.toFixed(1)
    };
  };

  const stats = getStatistics();

  if (loading) {
    return (
      <div className="container">
        <Sidebar />
        <main className="main">
          <div className="loading">Loading quiz results...</div>
        </main>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="container">
        <Sidebar />
        <main className="main">
          <div className="error">Quiz not found</div>
        </main>
      </div>
    );
  }

  return (
    <div className="container">
      <Sidebar />
      <main className="main">
        <div className="header">
          <div>
            <h2>Quiz Results: {quiz.title}</h2>
            <p className="quiz-details">
              {quiz.subject} | {quiz.totalQuestions} Questions | {quiz.timeLimit} minutes
            </p>
          </div>
          <button className="back-btn" onClick={() => navigate("/teacher/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>

        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Attempts</h3>
              <div className="stat-value">{stats.totalAttempts}</div>
            </div>
            <div className="stat-card">
              <h3>Average Score</h3>
              <div className="stat-value">{stats.avgScore}%</div>
            </div>
            <div className="stat-card">
              <h3>Highest Score</h3>
              <div className="stat-value">{stats.maxScore}%</div>
            </div>
            <div className="stat-card">
              <h3>Lowest Score</h3>
              <div className="stat-value">{stats.minScore}%</div>
            </div>
            <div className="stat-card">
              <h3>Pass Rate</h3>
              <div className="stat-value">{stats.passRate}%</div>
              <small>(≥60% to pass)</small>
            </div>
          </div>
        )}

        <div className="attempts-section">
          <h3>Individual Attempts</h3>
          {attempts.length > 0 ? (
            <div className="attempts-table">
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Score</th>
                    <th>Correct Answers</th>
                    <th>Total Questions</th>
                    <th>Completion Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((attempt, index) => (
                    <tr key={index}>
                      <td>{attempt.studentId}</td>
                      <td>
                        <span className={`score-badge ${attempt.score >= 60 ? 'pass' : 'fail'}`}>
                          {attempt.score}%
                        </span>
                      </td>
                      <td>{attempt.correctAnswers}</td>
                      <td>{attempt.totalQuestions}</td>
                      <td>{new Date(attempt.completedAt).toLocaleString()}</td>
                      <td>
                        <span className={`status-badge ${attempt.score >= 60 ? 'passed' : 'failed'}`}>
                          {attempt.score >= 60 ? 'Passed' : 'Failed'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="no-attempts">
              <h4>No attempts yet</h4>
              <p>Students haven't attempted this quiz yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default QuizResults;
