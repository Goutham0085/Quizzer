import React, { useState, useEffect } from "react";
import "./result.css";
import Sidebar from "../sidebarT/sidebarT";

export default function ResultsPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [visibleQuizId, setVisibleQuizId] = useState(null);
  const [attemptsMap, setAttemptsMap] = useState({});

  useEffect(() => {
    fetch("http://localhost:8080/api/quizzes")
      .then((res) => res.json())
      .then((data) => {
        setQuizzes(data);
        const loadAttempts = async () => {
          const map = {};
          for (const quiz of data) {
            const res = await fetch(`http://localhost:8080/api/quizzes/${quiz.id}/attempts`);
            const attempts = await res.json();
            map[quiz.id] = attempts.map((a) => ({
              student: a.studentId,
              score: `${a.score} / 100`,
              status: "Graded",
            }));
          }
          setAttemptsMap(map);
        };
        loadAttempts();
      });
  }, []);

  const toggleResults = (quizId) => {
    setVisibleQuizId((prev) => (prev === quizId ? null : quizId));
  };

  const calculateAverage = (attempts) => {
    const graded = attempts.filter((a) => a.status === "Graded");
    const totalScore = graded.reduce((sum, a) => {
      const score = parseFloat(a.score?.split(" / ")[0]);
      return sum + (isNaN(score) ? 0 : score);
    }, 0);
    return graded.length ? (totalScore / graded.length).toFixed(1) : "—";
  };

  return (
    <div className="container">
      <Sidebar />
      <main className="main">
        <div className="header">
          <h2>My Quizzes</h2>
        </div>

        <div className="quiz-list">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <div>
                <h3>{quiz.title}</h3>
                <p>
                  {quiz.subject} | {quiz.totalQuestions} Questions
                </p>
              </div>
              <button
                className="view-btn"
                onClick={() => toggleResults(quiz.id)}
              >
                {visibleQuizId === quiz.id ? "Hide Students" : "View All Students"}
              </button>

              {visibleQuizId === quiz.id && (
                <div className="results-section">
                  <h4 style={{ marginTop: "20px" }}>
                    {quiz.title} – Student Attempts
                  </h4>
                  <table className="results-table">
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Score</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(attemptsMap[quiz.id] || []).map((attempt, index) => (
                        <tr key={index}>
                          <td>{attempt.student}</td>
                          <td>{attempt.score}</td>
                          <td>{attempt.status}</td>
                          <td>
                            {attempt.status === "Pending" ? (
                              <button className="grade-btn">Grade</button>
                            ) : (
                              <button className="view-btn">View</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="summary-box">
                    <p>
                      <strong>Total Attempts:</strong>{" "}
                      {attemptsMap[quiz.id]?.length || 0}
                    </p>
                    <p>
                      <strong>Average Score:</strong>{" "}
                      {calculateAverage(attemptsMap[quiz.id] || [])} / 10
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
