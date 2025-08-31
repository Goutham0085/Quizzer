package com.quizzer.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.quizzer.dto.QuizDtos;
import com.quizzer.model.Question;
import com.quizzer.model.Quiz;
import com.quizzer.model.QuizAttempt;
import com.quizzer.repository.QuestionRepository;
import com.quizzer.repository.QuizAttemptRepository;
import com.quizzer.repository.QuizRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class QuizService {
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public QuizService(QuizRepository quizRepository,
                       QuestionRepository questionRepository,
                       QuizAttemptRepository attemptRepository) {
        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
    }

    @Transactional
    public Quiz createQuiz(QuizDtos.CreateQuizRequest req) {
        Quiz quiz = new Quiz();
        quiz.setTitle(req.title);
        quiz.setSubject(req.subject);
        quiz.setDescription(req.description);
        quiz.setTimeLimit(req.timeLimit);
        quiz.setTotalQuestions(req.totalQuestions);
        quiz.setCreatedBy(req.createdBy);
        quiz.setStatus(req.status != null ? req.status : "active");
        quiz = quizRepository.save(quiz);

        if (req.questions != null) {
            for (QuizDtos.QuestionDto qd : req.questions) {
                Question q = new Question();
                q.setQuiz(quiz);
                q.setText(qd.text);
                q.setType(qd.type);
                try {
                    String optionsJson = qd.options != null ? objectMapper.writeValueAsString(qd.options) : null;
                    q.setOptionsJson(optionsJson);
                } catch (Exception e) {
                    q.setOptionsJson(null);
                }
                q.setCorrectAnswerIndex(qd.correctAnswerIndex);
                questionRepository.save(q);
            }
        }

        return quiz;
    }

    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    public Optional<Quiz> getQuiz(Long id) {
        return quizRepository.findById(id);
    }

    @Transactional
    public QuizAttempt submitAttempt(QuizDtos.SubmitAttemptRequest req) {
        Quiz quiz = quizRepository.findById(req.quizId).orElseThrow();

        Map<Long, Integer> answers = req.answers != null ? req.answers : Collections.emptyMap();

        // Calculate score
        int correct = 0;
        int total = quiz.getQuestions().size();

        Map<Long, Integer> correctMap = new HashMap<>();
        for (Question q : quiz.getQuestions()) {
            correctMap.put(q.getId(), q.getCorrectAnswerIndex());
        }
        for (Map.Entry<Long, Integer> entry : answers.entrySet()) {
            Integer expected = correctMap.get(entry.getKey());
            if (expected != null && Objects.equals(expected, entry.getValue())) {
                correct++;
            }
        }
        int score = total == 0 ? 0 : (int) Math.round((correct * 100.0) / total);

        QuizAttempt attempt = new QuizAttempt();
        attempt.setQuiz(quiz);
        attempt.setStudentId(req.studentId);
        try {
            attempt.setAnswersJson(objectMapper.writeValueAsString(answers));
        } catch (Exception e) {
            attempt.setAnswersJson("{}");
        }
        attempt.setCorrectAnswers(correct);
        attempt.setTotalQuestions(total);
        attempt.setScore(score);
        return attemptRepository.save(attempt);
    }

    public List<QuizAttempt> getAttemptsForQuiz(Long quizId) {
        return attemptRepository.findByQuiz_Id(quizId);
    }

    public List<QuizAttempt> getAttemptsForStudent(String studentId) {
        return attemptRepository.findByStudentId(studentId);
    }
}


