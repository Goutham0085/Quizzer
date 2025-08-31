package com.quizzer.dto;

import com.quizzer.model.User;

public class UserDtos {
    
    public static class CreateUserRequest {
        public String username;
        public String email;
        public String password;
        public String role; // "STUDENT", "TEACHER", "ADMIN"
        public String firstName;
        public String lastName;
    }

    public static class LoginRequest {
        public String email;
        public String password;
        public String role;
    }

    public static class LoginResponse {
        public Long id;
        public String username;
        public String email;
        public String role;
        public String firstName;
        public String lastName;
        public String token; // For future JWT implementation
        
        public LoginResponse(User user) {
            this.id = user.getId();
            this.username = user.getUsername();
            this.email = user.getEmail();
            this.role = user.getRole().name();
            this.firstName = user.getFirstName();
            this.lastName = user.getLastName();
        }
    }

    public static class UserResponse {
        public Long id;
        public String username;
        public String email;
        public String role;
        public String firstName;
        public String lastName;
        public boolean active;
        
        public UserResponse(User user) {
            this.id = user.getId();
            this.username = user.getUsername();
            this.email = user.getEmail();
            this.role = user.getRole().name();
            this.firstName = user.getFirstName();
            this.lastName = user.getLastName();
            this.active = user.isActive();
        }
    }
}
