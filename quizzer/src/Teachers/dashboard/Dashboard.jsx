import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS LINE
import "./Dashboard.css";
import Sidebar from "../sidebarT/sidebarT.jsx";

function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate(); // ✅ INITIALIZE NAVIGATE

  useEffect(() => {
    fetch("./quizzes.json")
      .then((res) => res.json())
      .then((data) => setQuizzes(data))
      .catch((err) => console.error("Failed to load quizzes:", err));
  }, []);

  const handleCreateQuiz = () => {
    navigate("/createnew"); // ✅ navigate works only if useNavigate is used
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
          {quizzes.map((quiz, index) => (
            <div className="quiz-card" key={index}>
              <div>
                <h3>{quiz.title}</h3>
                <p>
                  {quiz.subject} | {quiz.questions} Questions
                </p>
              </div>
              <button className="view-btn">View Attempts</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
