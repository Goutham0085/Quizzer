class QuizService {
  constructor() {
    this.baseURL = 'http://localhost:8080/api';
  }

  // Student Portal Methods
  async getAssignedQuizzes(studentId = 'student1') {
    const res = await fetch(`${this.baseURL}/quizzes`);
    const data = await res.json();
    return (data || []).map(q => ({
      id: q.id,
      title: q.title,
      subject: q.subject,
      description: q.description,
      timeLimit: q.timeLimit || 0,
      totalQuestions: q.totalQuestions ?? (q.questions ? q.questions.length : 0),
      deadline: q.deadline,
      status: 'assigned'
    }));
  }

  async getQuizForAttempt(quizId, studentId = 'student1') {
    const res = await fetch(`${this.baseURL}/quizzes/${quizId}`);
    if (!res.ok) throw new Error('Quiz not found');
    const q = await res.json();
    // Map backend shape to UI shape
    return {
      id: q.id,
      title: q.title,
      description: q.description || '',
      timeLimit: q.timeLimit || 0,
      questions: (q.questions || []).map(qq => ({
        id: qq.id,
        question: qq.text,
        options: this.safeParseOptions(qq.optionsJson),
      }))
    };
  }

  async submitQuizAttempt(quizId, studentId, answers) {
    const response = await fetch(`${this.baseURL}/attempts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + btoa(`${studentId}:stud123`),
      },
      body: JSON.stringify({ quizId: Number(quizId), studentId, answers })
    });
    if (!response.ok) throw new Error('Failed to submit attempt');
    const attempt = await response.json();
    // Return minimal result for UI
    return {
      attempt: {
        correctAnswers: attempt.correctAnswers,
        totalQuestions: attempt.totalQuestions,
        score: attempt.score,
      },
      feedback: {},
      score: attempt.score,
    };
  }

  async getStudentHistory(studentId = 'student1') {
    const res = await fetch(`${this.baseURL}/students/${studentId}/attempts`, {
      headers: { 'Authorization': 'Basic ' + btoa(`${studentId}:stud123`) }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
  }

  safeParseOptions(optionsJson) {
    try {
      const arr = optionsJson ? JSON.parse(optionsJson) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }
}

export default new QuizService();
  