package com.quizzer.controller;

import com.quizzer.dto.UserDtos;
import com.quizzer.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public ResponseEntity<UserDtos.LoginResponse> login(@RequestBody UserDtos.LoginRequest request) {
        Optional<UserDtos.LoginResponse> response = userService.authenticate(request);
        return response.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.status(401).build());
    }

    @PostMapping("/register")
    public ResponseEntity<UserDtos.UserResponse> register(@RequestBody UserDtos.CreateUserRequest request) {
        try {
            UserDtos.UserResponse response = userService.createUser(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserDtos.UserResponse>> getAllUsers() {
        List<UserDtos.UserResponse> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/users/role/{role}")
    public ResponseEntity<List<UserDtos.UserResponse>> getUsersByRole(@PathVariable String role) {
        try {
            List<UserDtos.UserResponse> users = userService.getUsersByRole(role);
            return ResponseEntity.ok(users);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<UserDtos.UserResponse> updateUser(@PathVariable Long id, @RequestBody UserDtos.CreateUserRequest request) {
        try {
            UserDtos.UserResponse response = userService.updateUser(id, request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        boolean deleted = userService.deleteUser(id);
        return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }
}
