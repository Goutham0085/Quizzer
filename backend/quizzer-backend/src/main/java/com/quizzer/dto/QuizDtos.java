package com.quizzer.dto;

import java.util.List;

public class QuizDtos {
    public static class CreateQuizRequest {
        public String title;
        public String subject;
        public String description;
        public Integer timeLimit;
        public Integer totalQuestions;
        public String createdBy;
        public String status;
        public List<QuestionDto> questions;
    }

    public static class QuestionDto {
        public String text;
        public String type;
        public List<String> options;
        public Integer correctAnswerIndex;
    }

    public static class SubmitAttemptRequest {
        public Long quizId;
        public String studentId;
        public java.util.Map<Long, Integer> answers; // questionId -> answerIndex
    }
}



