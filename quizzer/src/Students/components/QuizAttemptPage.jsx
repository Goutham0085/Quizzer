import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./QuizAttempt.css";

const QuizAttemptPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  useEffect(() => {
    if (timeLeft > 0 && !submitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quiz && !submitted) {
      handleSubmit();
    }
  }, [timeLeft, submitted, quiz]);

  const fetchQuiz = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/quizzes/${quizId}`);
      if (response.ok) {
        const quizData = await response.json();
        setQuiz(quizData);
        setTimeLeft(quizData.timeLimit * 60); // Convert to seconds
      } else {
        alert("Failed to load quiz");
        navigate("/student/dashboard");
      }
    } catch (error) {
      console.error("Error fetching quiz:", error);
      alert("Error loading quiz");
      navigate("/student/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    });
  };

  const handleSubmit = async () => {
    if (submitted) return;

    setSubmitted(true);
    const userId = localStorage.getItem('userId') || 'student1';

    try {
      const response = await fetch(`http://localhost:8080/api/quizzes/${quizId}/attempts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId: userId,
          answers: answers
        }),
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Quiz submitted! Your score: ${result.score}% (${result.correctAnswers}/${result.totalQuestions} correct)`);
        navigate("/student/dashboard");
      } else {
        alert("Failed to submit quiz");
        setSubmitted(false);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Error submitting quiz");
      setSubmitted(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return <div className="quiz-loading">Loading quiz...</div>;
  }

  if (!quiz) {
    return <div className="quiz-error">Quiz not found</div>;
  }

  const currentQ = quiz.questions[currentQuestion];

  return (
    <div className="quiz-attempt-container">
      <div className="quiz-header">
        <h1>{quiz.title}</h1>
        <div className="quiz-info">
          <span className="subject">{quiz.subject}</span>
          <span className="time-left">Time Left: {formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="quiz-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
        <span className="progress-text">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </span>
      </div>

      <div className="question-container">
        <div className="question-header">
          <h2>Question {currentQuestion + 1}</h2>
        </div>
        
        <div className="question-text">
          {currentQ.text}
        </div>

        <div className="options-container">
          {currentQ.type === 'multiple-choice' || currentQ.type === 'mcq' ? (
            currentQ.options?.map((option, index) => (
              <div 
                key={index} 
                className={`option ${answers[currentQ.id] === index ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(currentQ.id, index)}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </div>
            ))
          ) : currentQ.type === 'truefalse' ? (
            <>
              <div 
                className={`option ${answers[currentQ.id] === 0 ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(currentQ.id, 0)}
              >
                <span className="option-letter">T</span>
                <span className="option-text">True</span>
              </div>
              <div 
                className={`option ${answers[currentQ.id] === 1 ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(currentQ.id, 1)}
              >
                <span className="option-letter">F</span>
                <span className="option-text">False</span>
              </div>
            </>
          ) : (
            <textarea 
              className="short-answer"
              placeholder="Enter your answer here..."
              onChange={(e) => handleAnswerSelect(currentQ.id, e.target.value)}
            />
          )}
        </div>
      </div>

      <div className="quiz-navigation">
        <button 
          className="nav-btn prev"
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        
        <div className="question-numbers">
          {quiz.questions.map((_, index) => (
            <button
              key={index}
              className={`question-num ${index === currentQuestion ? 'current' : ''} ${answers[quiz.questions[index].id] !== undefined ? 'answered' : ''}`}
              onClick={() => setCurrentQuestion(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {currentQuestion < quiz.questions.length - 1 ? (
          <button 
            className="nav-btn next"
            onClick={() => setCurrentQuestion(currentQuestion + 1)}
          >
            Next
          </button>
        ) : (
          <button 
            className="submit-btn"
            onClick={handleSubmit}
            disabled={submitted}
          >
            {submitted ? 'Submitting...' : 'Submit Quiz'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizAttemptPage;
