import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../home/home.css"; 
const Dashboard = () => {
  const [assignedQuizzes, setAssignedQuizzes] = useState([]);

  // Mock data - replace with actual API call
  useEffect(() => {
    const mockQuizzes = [
      {
        id: 1,
        title: "Intro to Physics",
        subject: "Physics",
        questions: 10,
        deadline: "2025-07-25T23:59:59",
        status: "assigned",
        timeLimit: 30,
      },
      {
        id: 2,
        title: "Basic Chemistry",
        subject: "Chemistry",
        questions: 15,
        deadline: "2025-07-26T23:59:59",
        status: "assigned",
        timeLimit: 45,
      },
      {
        id: 3,
        title: "Mathematics Quiz",
        subject: "Mathematics",
        questions: 12,
        deadline: "2025-07-24T23:59:59",
        status: "completed",
        score: 85,
        timeLimit: 40,
      },
    ];
    setAssignedQuizzes(mockQuizzes);
  }, []);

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

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Assigned Quizzes</h1>
        <p>View and attempt your assigned quizzes below</p>
      </div>

      <div className="quiz-grid">
        {assignedQuizzes.map((quiz) => (
          <div key={quiz.id} className={`quiz-card ${quiz.status}`}>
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

              {quiz.status === "completed" && (
                <div className="score">
                  <strong>Score: </strong>
                  {quiz.score}%
                </div>
              )}
            </div>

            <div className="quiz-actions">
              {quiz.status === "assigned" && !isOverdue(quiz.deadline) ? (
                <Link to={`/attempt/${quiz.id}`} className="btn btn-primary">
                  Attempt Quiz
                </Link>
              ) : quiz.status === "completed" ? (
                <Link to={`/history`} className="btn btn-secondary">
                  View Results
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
  );
};

export default Dashboard;
