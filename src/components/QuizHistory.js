import React, { useState, useEffect } from 'react';

const QuizHistory = () => {
  const [quizHistory, setQuizHistory] = useState([]);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockHistory = [
      {
        id: 1,
        title: 'Mathematics Quiz',
        subject: 'Mathematics',
        score: 85,
        totalQuestions: 12,
        completedAt: '2025-07-20T14:30:00',
        timeSpent: 35
      },
      {
        id: 2,
        title: 'Basic Chemistry',
        subject: 'Chemistry',
        score: 92,
        totalQuestions: 15,
        completedAt: '2025-07-18T16:45:00',
        timeSpent: 42
      }
    ];
    setQuizHistory(mockHistory);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreClass = (score) => {
    if (score >= 90) return 'excellent';
    if (score >= 80) return 'good';
    if (score >= 70) return 'average';
    return 'needs-improvement';
  };

  return (
    <div className="quiz-history">
      <div className="page-header">
        <h1>Quiz History</h1>
        <p>View your past quiz attempts and scores</p>
      </div>

      {quizHistory.length === 0 ? (
        <div className="no-history">
          <p>No quiz history available yet.</p>
        </div>
      ) : (
        <div className="history-grid">
          {quizHistory.map((quiz) => (
            <div key={quiz.id} className="history-card">
              <div className="quiz-details">
                <h3>{quiz.title}</h3>
                <p className="subject">{quiz.subject}</p>
                <p className="completed-date">
                  Completed: {formatDate(quiz.completedAt)}
                </p>
                <p className="time-spent">Time spent: {quiz.timeSpent} minutes</p>
              </div>
              
              <div className="score-section">
                <div className={`score ${getScoreClass(quiz.score)}`}>
                  {quiz.score}%
                </div>
                <p className="score-details">
                  {Math.round(quiz.score * quiz.totalQuestions / 100)} / {quiz.totalQuestions} correct
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizHistory;
