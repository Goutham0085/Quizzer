package com.quizzer.controller;

import com.quizzer.dto.QuizDtos;
import com.quizzer.model.Quiz;
import com.quizzer.model.QuizAttempt;
import com.quizzer.service.QuizService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/quizzes")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizController {
    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @PostMapping
    public ResponseEntity<Quiz> createQuiz(@RequestBody QuizDtos.CreateQuizRequest request) {
        Quiz quiz = quizService.createQuiz(request);
        return ResponseEntity.ok(quiz);
    }

    @GetMapping
    public ResponseEntity<List<Quiz>> getAllQuizzes() {
        List<Quiz> quizzes = quizService.getAllQuizzes();
        return ResponseEntity.ok(quizzes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Quiz> getQuiz(@PathVariable Long id) {
        Optional<Quiz> quiz = quizService.getQuiz(id);
        return quiz.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/attempts")
    public ResponseEntity<QuizAttempt> submitAttempt(@PathVariable Long id, @RequestBody QuizDtos.SubmitAttemptRequest request) {
        request.quizId = id; // Ensure the quiz ID matches the path
        QuizAttempt attempt = quizService.submitAttempt(request);
        return ResponseEntity.ok(attempt);
    }

    @GetMapping("/{id}/attempts")
    public ResponseEntity<List<QuizAttempt>> getQuizAttempts(@PathVariable Long id) {
        List<QuizAttempt> attempts = quizService.getAttemptsForQuiz(id);
        return ResponseEntity.ok(attempts);
    }

    @GetMapping("/attempts/student/{studentId}")
    public ResponseEntity<List<QuizAttempt>> getStudentAttempts(@PathVariable String studentId) {
        List<QuizAttempt> attempts = quizService.getAttemptsForStudent(studentId);
        return ResponseEntity.ok(attempts);
    }
}
