package com.quizzer.service;

import com.quizzer.dto.UserDtos;
import com.quizzer.model.User;
import com.quizzer.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserDtos.UserResponse createUser(UserDtos.CreateUserRequest request) {
        if (userRepository.existsByUsername(request.username)) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.email)) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(request.username);
        user.setEmail(request.email);
        user.setPassword(passwordEncoder.encode(request.password));
        user.setRole(User.Role.valueOf(request.role.toUpperCase()));
        user.setFirstName(request.firstName);
        user.setLastName(request.lastName);

        User savedUser = userRepository.save(user);
        return new UserDtos.UserResponse(savedUser);
    }

    public Optional<UserDtos.LoginResponse> authenticate(UserDtos.LoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (passwordEncoder.matches(request.password, user.getPassword()) && 
                user.getRole().name().equals(request.role.toUpperCase()) &&
                user.isActive()) {
                return Optional.of(new UserDtos.LoginResponse(user));
            }
        }
        return Optional.empty();
    }

    public List<UserDtos.UserResponse> getUsersByRole(String role) {
        User.Role userRole = User.Role.valueOf(role.toUpperCase());
        return userRepository.findByRole(userRole)
                .stream()
                .map(UserDtos.UserResponse::new)
                .collect(Collectors.toList());
    }

    public List<UserDtos.UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(UserDtos.UserResponse::new)
                .collect(Collectors.toList());
    }

    public UserDtos.UserResponse updateUser(Long id, UserDtos.CreateUserRequest request) {
        Optional<User> userOpt = userRepository.findById(id);
        if (!userOpt.isPresent()) {
            throw new RuntimeException("User not found");
        }

        User user = userOpt.get();
        
        // Check if username/email already exists for other users
        if (!user.getUsername().equals(request.username) && userRepository.existsByUsername(request.username)) {
            throw new RuntimeException("Username already exists");
        }
        if (!user.getEmail().equals(request.email) && userRepository.existsByEmail(request.email)) {
            throw new RuntimeException("Email already exists");
        }

        // Update user fields
        user.setUsername(request.username);
        user.setEmail(request.email);
        if (request.password != null && !request.password.trim().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.password));
        }
        user.setRole(User.Role.valueOf(request.role.toUpperCase()));
        user.setFirstName(request.firstName);
        user.setLastName(request.lastName);

        User savedUser = userRepository.save(user);
        return new UserDtos.UserResponse(savedUser);
    }

    public boolean deleteUser(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public void initializeDefaultUsers() {
        // Create default admin user if not exists
        if (!userRepository.existsByUsername("admin")) {
            UserDtos.CreateUserRequest adminReq = new UserDtos.CreateUserRequest();
            adminReq.username = "admin";
            adminReq.email = "admin@quizzer.com";
            adminReq.password = "admin123";
            adminReq.role = "ADMIN";
            adminReq.firstName = "Admin";
            adminReq.lastName = "User";
            createUser(adminReq);
        }

        // Create default teacher if not exists
        if (!userRepository.existsByUsername("teacher1")) {
            UserDtos.CreateUserRequest teacherReq = new UserDtos.CreateUserRequest();
            teacherReq.username = "teacher1";
            teacherReq.email = "teacher1@quizzer.com";
            teacherReq.password = "teach123";
            teacherReq.role = "TEACHER";
            teacherReq.firstName = "John";
            teacherReq.lastName = "Doe";
            createUser(teacherReq);
        }

        // Create default student if not exists
        if (!userRepository.existsByUsername("student1")) {
            UserDtos.CreateUserRequest studentReq = new UserDtos.CreateUserRequest();
            studentReq.username = "student1";
            studentReq.email = "student1@quizzer.com";
            studentReq.password = "stud123";
            studentReq.role = "STUDENT";
            studentReq.firstName = "Jane";
            studentReq.lastName = "Smith";
            createUser(studentReq);
        }
    }
}
