import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../home/home.css"; 
const Dashboard = () => {
  const [assignedQuizzes, setAssignedQuizzes] = useState([]);
  const [completedQuizzes, setCompletedQuizzes] = useState([]);

  useEffect(() => {
    loadQuizzes();
    loadCompletedQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/quizzes");
      const data = await res.json();
      const mapped = (data || []).map((q) => ({
        id: q.id,
        title: q.title,
        subject: q.subject,
        questions: q.totalQuestions ?? (q.questions ? q.questions.length : 0),
        deadline: q.deadline || new Date(Date.now() + 7*24*60*60*1000).toISOString(),
        status: "assigned",
        timeLimit: q.timeLimit || 0,
      }));
      setAssignedQuizzes(mapped);
    } catch (e) {
      console.error("Failed to load quizzes", e);
    }
  };

  const loadCompletedQuizzes = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (userId) {
        const res = await fetch(`http://localhost:8080/api/quizzes/attempts/student/${userId}`);
        if (res.ok) {
          const attempts = await res.json();
          setCompletedQuizzes(attempts);
        }
      }
    } catch (e) {
      console.error("Failed to load completed quizzes", e);
    }
  };

  const formatDeadline = (deadline) => {
    const date = new Date(deadline);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  const isOverdue = (deadline) => {
    return new Date(deadline) < new Date();
  };

  const isQuizCompleted = (quizId) => {
    return completedQuizzes.some(attempt => attempt.quiz.id === quizId);
  };

  const getQuizScore = (quizId) => {
    const attempt = completedQuizzes.find(attempt => attempt.quiz.id === quizId);
    return attempt ? attempt.score : null;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>View and attempt your assigned quizzes below</p>
      </div>

      {/* Completed Quizzes Section */}
      {completedQuizzes.length > 0 && (
        <div className="completed-section">
          <h2>Completed Quizzes</h2>
          <div className="quiz-grid">
            {completedQuizzes.map((attempt) => (
              <div key={attempt.id} className="quiz-card completed">
                <div className="quiz-info">
                  <h3>{attempt.quiz.title}</h3>
                  <p className="subject">
                    {attempt.quiz.subject} | {attempt.totalQuestions} Questions
                  </p>
                  <div className="score">
                    <strong>Score: </strong>
                    {attempt.score}% ({attempt.correctAnswers}/{attempt.totalQuestions} correct)
                  </div>
                  <div className="completed-date">
                    <strong>Completed: </strong>
                    {new Date(attempt.completedAt).toLocaleString()}
                  </div>
                </div>
                <div className="quiz-actions">
                  <button className="btn btn-secondary">
                    ✓ Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Quizzes Section */}
      <div className="available-section">
        <h2>Available Quizzes</h2>
        <div className="quiz-grid">
          {assignedQuizzes
            .filter(quiz => !isQuizCompleted(quiz.id))
            .map((quiz) => (
            <div key={quiz.id} className="quiz-card assigned">
              <div className="quiz-info">
                <h3>{quiz.title}</h3>
                <p className="subject">
                  {quiz.subject} | {quiz.questions} Questions
                </p>
                <p className="time-limit">Time Limit: {quiz.timeLimit} minutes</p>

                <div
                  className={`deadline ${
                    isOverdue(quiz.deadline) ? "overdue" : ""
                  }`}
                >
                  <strong>Deadline: </strong>
                  {formatDeadline(quiz.deadline)}
                  {isOverdue(quiz.deadline) && (
                    <span className="overdue-text"> (OVERDUE)</span>
                  )}
                </div>
              </div>

              <div className="quiz-actions">
                {!isOverdue(quiz.deadline) ? (
                  <Link to={`/attempt/${quiz.id}`} className="btn btn-primary">
                    Attempt Quiz
                  </Link>
                ) : (
                  <button className="btn btn-disabled" disabled>
                    Quiz Closed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
