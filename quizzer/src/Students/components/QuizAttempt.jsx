import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import quizService from '../services/quizService';

const QuizAttempt = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const currentStudentId = 'student1'; // In real app, get from auth
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      const quizData = await quizService.getQuizForAttempt(quizId, currentStudentId);
      setQuiz(quizData);
      setTimeRemaining(quizData.timeLimit * 60);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Timer functionality
  useEffect(() => {
    if (quizStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, timeRemaining]);

  const startQuiz = () => {
    setQuizStarted(true);
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    try {
      const result = await quizService.submitQuizAttempt(quiz.id, currentStudentId, answers);
      setResults(result);
      setShowFeedback(true);
    } catch (error) {
      console.error('Error submitting quiz:', error);
      alert('Error submitting quiz. Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) return <div className="loading">Loading quiz...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!quiz) return <div className="error">Quiz not found</div>;

  if (!quizStarted) {
    return (
      <div className="quiz-start">
        <h1>{quiz.title}</h1>
        <p className="quiz-description">{quiz.description}</p>
        <div className="quiz-instructions">
          <h3>Instructions:</h3>
          <ul>
            <li>This quiz contains {quiz.questions.length} questions</li>
            <li>Time limit: {quiz.timeLimit} minutes</li>
            <li>You can navigate between questions</li>
            <li>Submit before time runs out</li>
            <li>You will receive immediate feedback for objective questions</li>
            <li>Make sure you have a stable internet connection</li>
          </ul>
        </div>
        <button className="btn btn-primary btn-large" onClick={startQuiz}>
          Start Quiz
        </button>
      </div>
    );
  }

  if (showFeedback && results) {
    return (
      <div className="quiz-feedback">
        <h1>Quiz Completed!</h1>
        <div className="score-display">
          <h2>Your Score: {results.score}%</h2>
          <p>You got {results.attempt.correctAnswers} out of {results.attempt.totalQuestions} questions correct</p>
        </div>
        <div className="feedback-details">
          <h3>Question Review:</h3>
          {quiz.questions.map((question, index) => {
            const feedback = results.feedback[question.id];
            return (
              <div key={question.id} className="question-feedback">
                <h4>Question {index + 1}: {question.question}</h4>
                <p className={`answer ${feedback.correct ? 'correct' : 'incorrect'}`}>
                  Your answer: {question.options[feedback.userAnswer] || 'Not answered'}
                  {!feedback.correct && (
                    <span className="correct-answer">
                      <br />Correct answer: {question.options[feedback.correctAnswer]}
                    </span>
                  )}
                  <span className="points">
                    <br />Points: {feedback.points}/{question.points}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentQ = quiz.questions[currentQuestion];

  return (
    <div className="quiz-attempt">
      <div className="quiz-header">
        <h1>{quiz.title}</h1>
        <div className="quiz-timer">
          <span className={`timer ${timeRemaining < 300 ? 'warning' : ''}`}>
            ⏰ {formatTime(timeRemaining)}
          </span>
        </div>
      </div>

      <div className="question-progress">
        <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="question-container">
        <h2>{currentQ.question}</h2>
        
        <div className="options">
          {currentQ.options.map((option, index) => (
            <label key={index} className="option">
              <input
                type="radio"
                name={`question_${currentQ.id}`}
                value={index}
                checked={answers[currentQ.id] === index}
                onChange={() => handleAnswerSelect(currentQ.id, index)}
              />
              <span className="option-text">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="quiz-navigation">
        <button 
          className="btn btn-secondary" 
          onClick={handlePrevQuestion}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        
        <div className="question-indicators">
          {quiz.questions.map((_, index) => (
            <button
              key={index}
              className={`question-indicator ${
                index === currentQuestion ? 'current' : ''
              } ${answers[quiz.questions[index].id] !== undefined ? 'answered' : ''}`}
              onClick={() => setCurrentQuestion(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
        
        {currentQuestion < quiz.questions.length - 1 ? (
          <button className="btn btn-primary" onClick={handleNextQuestion}>
            Next
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleSubmitQuiz}>
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizAttempt;
