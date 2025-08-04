import React, { useState } from 'react';

const ReportIssue = () => {
  const [issueForm, setIssueForm] = useState({
    type: 'technical',
    quiz: '',
    question: '',
    description: '',
    priority: 'medium'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setIssueForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, send to backend API
    console.log('Issue reported:', issueForm);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setIssueForm({
        type: 'technical',
        quiz: '',
        question: '',
        description: '',
        priority: 'medium'
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="report-success">
        <div className="success-message">
          <h2>✅ Issue Reported Successfully</h2>
          <p>Thank you for your report. Our team will review it shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="report-issue">
      <div className="page-header">
        <h1>Report an Issue</h1>
        <p>Help us improve by reporting technical problems or question-related issues</p>
      </div>

      <form onSubmit={handleSubmit} className="issue-form">
        <div className="form-group">
          <label htmlFor="type">Issue Type</label>
          <select
            id="type"
            name="type"
            value={issueForm.type}
            onChange={handleInputChange}
            required
          >
            <option value="technical">Technical Problem</option>
            <option value="question">Question Related</option>
            <option value="content">Content Issue</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quiz">Quiz Name</label>
          <input
            type="text"
            id="quiz"
            name="quiz"
            value={issueForm.quiz}
            onChange={handleInputChange}
            placeholder="Enter the quiz name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="question">Question Number (if applicable)</label>
          <input
            type="text"
            id="question"
            name="question"
            value={issueForm.question}
            onChange={handleInputChange}
            placeholder="e.g., Question 5"
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={issueForm.priority}
            onChange={handleInputChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={issueForm.description}
            onChange={handleInputChange}
            placeholder="Please describe the issue in detail..."
            rows="6"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-large">
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default ReportIssue;
