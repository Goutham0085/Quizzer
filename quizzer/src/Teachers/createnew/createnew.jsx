import React, { useState } from "react";
import "./CreateNew.css";

const CreateNew = () => {
  const [questions, setQuestions] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(""); // For error messages

  const [metadata, setMetadata] = useState({
    title: "",
    subject: "",
    duration: "",
    totalMarks: "",
    numQuestions: "", // NEW: total questions allowed
    negativeMarking: false,
  });

  const addQuestion = (type) => {
    if (
      metadata.numQuestions &&
      questions.length >= parseInt(metadata.numQuestions)
    ) {
      setError(`You can only add ${metadata.numQuestions} questions.`);
      return;
    }
    setError("");

    const newQuestion = {
      id: Date.now(),
      type,
      text: "",
      options: type === "mcq" ? ["", "", "", ""] : [],
      answer: type === "mcq" ? null : type === "truefalse" ? null : undefined,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestionText = (index, text) => {
    const updated = [...questions];
    updated[index].text = text;
    setQuestions(updated);
  };

  const updateOptionText = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const removeQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const getQuestionLabel = (type) => {
    switch (type) {
      case "mcq":
        return "Multiple Choice";
      case "truefalse":
        return "True/False";
      case "short":
        return "Short Answer";
      default:
        return type;
    }
  };

  const handleSave = async () => {
    setError(""); // reset

    if (!metadata.numQuestions) {
      setError("Please specify the total number of questions.");
      return;
    }

    if (questions.length !== parseInt(metadata.numQuestions)) {
      setError(
        `You must have exactly ${metadata.numQuestions} questions before saving.`
      );
      return;
    }

    const quizData = {
      title: metadata.title,
      subject: metadata.subject,
      description: '',
      timeLimit: parseInt(metadata.duration || '0'),
      totalQuestions: parseInt(metadata.numQuestions || String(questions.length)),
      createdBy: localStorage.getItem('userId') || 'teacher1',
      status: 'active',
      questions: questions.map((q) => ({
        text: q.text,
        type: q.type === 'mcq' ? 'multiple-choice' : q.type,
        options: q.type === 'mcq' ? q.options : (q.type === 'truefalse' ? ['True', 'False'] : []),
        correctAnswerIndex: q.type === 'mcq' ? q.answer ?? null : 
                           q.type === 'truefalse' ? (q.answer === true ? 0 : q.answer === false ? 1 : null) : null,
      })),
    };

    try {
      const response = await fetch("http://localhost:8080/api/quizzes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic " + btoa("teacher1:teach123"),
        },
        body: JSON.stringify(quizData),
      });

      if (response.ok) {
        setSuccess(true);
        alert("Quiz saved successfully!");
      } else {
        alert("Failed to save quiz.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Error occurred. See console.");
    }
  };

  return (
    <div className="create-quiz-container">
      <h1 className="page-title">Create New Quiz</h1>

      <div className="form-card">
        <h2 className="section-title">Test Metadata</h2>
        <hr />

        <div className="form-data">
          <div className="form-row">
            <div className="form-group">
              <label>Quiz Title</label>
              <input
                type="text"
                placeholder="Enter title"
                value={metadata.title}
                onChange={(e) =>
                  setMetadata({ ...metadata, title: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                value={metadata.subject}
                onChange={(e) =>
                  setMetadata({ ...metadata, subject: e.target.value })
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Duration (Minutes)</label>
              <input
                type="number"
                placeholder="Enter duration"
                value={metadata.duration}
                onChange={(e) =>
                  setMetadata({ ...metadata, duration: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Total Marks</label>
              <input
                type="number"
                placeholder="Enter marks"
                value={metadata.totalMarks}
                onChange={(e) =>
                  setMetadata({ ...metadata, totalMarks: e.target.value })
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Number of Questions</label>
              <input
                type="number"
                placeholder="Enter number of questions"
                value={metadata.numQuestions}
                onChange={(e) =>
                  setMetadata({ ...metadata, numQuestions: e.target.value })
                }
              />
            </div>
          </div>

          <div className="checkbox-row">
            <label className="simple-checkbox">
              <input
                type="checkbox"
                checked={metadata.negativeMarking}
                onChange={(e) =>
                  setMetadata({
                    ...metadata,
                    negativeMarking: e.target.checked,
                  })
                }
              />
              Enable Negative Marking
            </label>
          </div>

          <h2 className="section-title">Questions</h2>
          <hr />

          <div className="question-buttons">
            <button className="gray-btn" onClick={() => addQuestion("mcq")}>
              Add Multiple Choice
            </button>
            <button
              className="gray-btn"
              onClick={() => addQuestion("truefalse")}
            >
              Add True/False
            </button>
            <button className="gray-btn" onClick={() => addQuestion("short")}>
              Add Short Answer
            </button>
          </div>

          {questions.map((q, index) => (
            <div key={q.id} className="question-card">
              <div className="question-header">
                <strong>
                  Question {index + 1}: {getQuestionLabel(q.type)}
                </strong>
                <button
                  className="remove-btn"
                  onClick={() => removeQuestion(q.id)}
                >
                  Remove
                </button>
              </div>

              <textarea
                placeholder="Enter question text..."
                value={q.text}
                onChange={(e) => updateQuestionText(index, e.target.value)}
              />

              {q.type === "mcq" &&
                q.options.map((opt, i) => (
                  <div key={i} className="mcq-option">
                    <input
                      type="radio"
                      name={`mcq-${q.id}`}
                      checked={q.answer === i}
                      onChange={() => {
                        const updated = [...questions];
                        updated[index].answer = i;
                        setQuestions(updated);
                      }}
                    />
                    <input
                      type="text"
                      placeholder={`Option ${i + 1}`}
                      value={opt}
                      onChange={(e) =>
                        updateOptionText(index, i, e.target.value)
                      }
                    />
                  </div>
                ))}

              {q.type === "truefalse" && (
                <div className="tfi-option">
                  <label>
                    <input
                      type="radio"
                      name={`tf-${q.id}`}
                      checked={q.answer === true}
                      onChange={() => {
                        const updated = [...questions];
                        updated[index].answer = true;
                        setQuestions(updated);
                      }}
                    />
                    True
                  </label>
                  <label>
                    <input
                      type="radio"
                      name={`tf-${q.id}`}
                      checked={q.answer === false}
                      onChange={() => {
                        const updated = [...questions];
                        updated[index].answer = false;
                        setQuestions(updated);
                      }}
                    />
                    False
                  </label>
                </div>
              )}

              {q.type === "short" && (
                <input type="text" disabled placeholder="Short answer text" />
              )}
            </div>
          ))}

          {error && <p className="error-message">⚠ {error}</p>}

          <div className="save-button-container">
            <button className="save-btn" onClick={handleSave}>
              Save Quiz
            </button>
            {success && (
              <p className="success-message">✅ Quiz saved successfully!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNew;
