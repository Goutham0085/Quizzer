package com.quizzer.repository;

import com.quizzer.model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    List<QuizAttempt> findByQuiz_Id(Long quizId);
    List<QuizAttempt> findByStudentId(String studentId);
}


