// Mock database - in production, this would be your actual API endpoints
class QuizService {
    constructor() {
      this.baseURL = 'http://localhost:3001/api'; // Your backend URL
      this.initializeLocalStorage();
    }
  
    // Initialize with some sample data if localStorage is empty
    initializeLocalStorage() {
      if (!localStorage.getItem('quizzes')) {
        const sampleQuizzes = [
          {
            id: 1,
            title: 'Basic Mathematics',
            subject: 'Mathematics',
            description: 'Fundamental math concepts',
            timeLimit: 30,
            totalQuestions: 10,
            createdBy: 'teacher1',
            createdAt: '2025-07-20T10:00:00Z',
            deadline: '2025-07-30T23:59:59Z',
            status: 'active',
            questions: [
              {
                id: 1,
                question: 'What is 2 + 2?',
                type: 'multiple-choice',
                options: ['3', '4', '5', '6'],
                correctAnswer: 1,
                points: 1
              },
              {
                id: 2,
                question: 'What is 5 × 3?',
                type: 'multiple-choice',
                options: ['12', '15', '18', '20'],
                correctAnswer: 1,
                points: 1
              }
            ],
            assignedStudents: ['student1', 'student2', 'student3']
          }
        ];
        localStorage.setItem('quizzes', JSON.stringify(sampleQuizzes));
      }
  
      if (!localStorage.getItem('quizAttempts')) {
        localStorage.setItem('quizAttempts', JSON.stringify([]));
      }
  
      if (!localStorage.getItem('students')) {
        const sampleStudents = [
          { id: 'student1', name: 'John Doe', email: 'john@example.com' },
          { id: 'student2', name: 'Jane Smith', email: 'jane@example.com' },
          { id: 'student3', name: 'Bob Johnson', email: 'bob@example.com' }
        ];
        localStorage.setItem('students', JSON.stringify(sampleStudents));
      }
    }
  
    // Quiz Management Methods (for Teacher Portal)
    async createQuiz(quizData) {
      const quizzes = this.getQuizzes();
      const newQuiz = {
        ...quizData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        status: 'active'
      };
      quizzes.push(newQuiz);
      localStorage.setItem('quizzes', JSON.stringify(quizzes));
      return newQuiz;
    }
  
    async updateQuiz(quizId, updates) {
      const quizzes = this.getQuizzes();
      const index = quizzes.findIndex(q => q.id === parseInt(quizId));
      if (index !== -1) {
        quizzes[index] = { ...quizzes[index], ...updates };
        localStorage.setItem('quizzes', JSON.stringify(quizzes));
        return quizzes[index];
      }
      throw new Error('Quiz not found');
    }
  
    async deleteQuiz(quizId) {
      const quizzes = this.getQuizzes();
      const filtered = quizzes.filter(q => q.id !== parseInt(quizId));
      localStorage.setItem('quizzes', JSON.stringify(filtered));
      return true;
    }
  
    // Student Portal Methods
    async getAssignedQuizzes(studentId = 'student1') {
      const quizzes = this.getQuizzes();
      const attempts = this.getQuizAttempts();
      
      return quizzes
        .filter(quiz => 
          quiz.assignedStudents.includes(studentId) && 
          quiz.status === 'active'
        )
        .map(quiz => {
          const attempt = attempts.find(a => 
            a.quizId === quiz.id && a.studentId === studentId
          );
          
          return {
            ...quiz,
            status: attempt ? 'completed' : 'assigned',
            score: attempt ? attempt.score : null,
            attemptedAt: attempt ? attempt.completedAt : null
          };
        });
    }
  
    async getQuizForAttempt(quizId, studentId = 'student1') {
      const quizzes = this.getQuizzes();
      const quiz = quizzes.find(q => q.id === parseInt(quizId));
      
      if (!quiz) {
        throw new Error('Quiz not found');
      }
  
      if (!quiz.assignedStudents.includes(studentId)) {
        throw new Error('Quiz not assigned to this student');
      }
  
      // Check if already attempted
      const attempts = this.getQuizAttempts();
      const existingAttempt = attempts.find(a => 
        a.quizId === quiz.id && a.studentId === studentId
      );
  
      if (existingAttempt) {
        throw new Error('Quiz already attempted');
      }
  
      return quiz;
    }
  
    async submitQuizAttempt(quizId, studentId, answers) {
      const quiz = await this.getQuizForAttempt(quizId, studentId);
      
      // Calculate score
      let correctAnswers = 0;
      const feedback = {};
      
      quiz.questions.forEach(question => {
        const userAnswer = answers[question.id];
        const isCorrect = userAnswer === question.correctAnswer;
        
        if (isCorrect) correctAnswers++;
        
        feedback[question.id] = {
          correct: isCorrect,
          userAnswer: userAnswer,
          correctAnswer: question.correctAnswer,
          points: isCorrect ? question.points : 0
        };
      });
  
      const score = Math.round((correctAnswers / quiz.questions.length) * 100);
      
      // Save attempt
      const attempts = this.getQuizAttempts();
      const newAttempt = {
        id: Date.now(),
        quizId: quiz.id,
        studentId: studentId,
        answers: answers,
        feedback: feedback,
        score: score,
        correctAnswers: correctAnswers,
        totalQuestions: quiz.questions.length,
        completedAt: new Date().toISOString(),
        timeSpent: 0 // You can track this
      };
  
      attempts.push(newAttempt);
      localStorage.setItem('quizAttempts', JSON.stringify(attempts));
      
      return {
        attempt: newAttempt,
        feedback: feedback,
        score: score
      };
    }
  
    async getStudentHistory(studentId = 'student1') {
      const attempts = this.getQuizAttempts();
      const quizzes = this.getQuizzes();
      
      return attempts
        .filter(attempt => attempt.studentId === studentId)
        .map(attempt => {
          const quiz = quizzes.find(q => q.id === attempt.quizId);
          return {
            ...attempt,
            quizTitle: quiz ? quiz.title : 'Unknown Quiz',
            subject: quiz ? quiz.subject : 'Unknown'
          };
        })
        .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
    }
  
    // Helper methods
    getQuizzes() {
      return JSON.parse(localStorage.getItem('quizzes') || '[]');
    }
  
    getQuizAttempts() {
      return JSON.parse(localStorage.getItem('quizAttempts') || '[]');
    }
  
    // For Teacher Portal - Get quiz results
    async getQuizResults(quizId) {
      const attempts = this.getQuizAttempts();
      const students = JSON.parse(localStorage.getItem('students') || '[]');
      
      return attempts
        .filter(attempt => attempt.quizId === parseInt(quizId))
        .map(attempt => {
          const student = students.find(s => s.id === attempt.studentId);
          return {
            ...attempt,
            studentName: student ? student.name : 'Unknown Student',
            studentEmail: student ? student.email : ''
          };
        });
    }
  }
  
  export default new QuizService();
  