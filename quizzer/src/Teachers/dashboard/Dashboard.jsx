import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Sidebar from "../sidebarT/sidebarT.jsx";

function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/quizzes.json")
      .then((res) => res.json())
      .then((data) => {
        setQuizzes(data);
        console.log("Quizzes loaded:", data);
      })
      .catch((err) => console.error("Error loading quizzes:", err));
  }, []);

  const handleCreateQuiz = () => {
    navigate("/teacher/createnew");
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
                <div>
                  <h3>{quiz.title}</h3>
                  <p>
                    {quiz.subject} | {quiz.questions} Questions
                  </p>
                </div>
                <button className="view-btn">View Attempts</button>
              </div>
            ))
          ) : (
            <p className="no-quizzes">No quizzes found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
