package com.quizzer;

import com.quizzer.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class QuizzerBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(QuizzerBackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner initializeDefaultUsers(UserService userService) {
        return args -> {
            userService.initializeDefaultUsers();
        };
    }
}


