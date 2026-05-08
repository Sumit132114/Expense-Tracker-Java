package com.example.expensetracker.controller;

import com.example.expensetracker.dto.JwtResponse;
import com.example.expensetracker.dto.LoginRequest;
import com.example.expensetracker.dto.SignupRequest;
import com.example.expensetracker.service.AuthService;
import com.example.expensetracker.service.RefreshTokenService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthService authService;

    @Autowired
    RefreshTokenService refreshTokenService;

    @Autowired
    com.example.expensetracker.security.JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<com.example.expensetracker.dto.JwtResponse>> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                authService.authenticateUser(loginRequest), "Login successful"));
    }

    @PostMapping("/refreshtoken")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<com.example.expensetracker.dto.TokenRefreshResponse>> refreshtoken(@Valid @RequestBody com.example.expensetracker.dto.TokenRefreshRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(com.example.expensetracker.entity.RefreshToken::getUser)
                .map(user -> {
                    String token = jwtUtils.generateTokenFromUsername(user.getUsername());
                    return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                            new com.example.expensetracker.dto.TokenRefreshResponse(token, requestRefreshToken), "Token refreshed"));
                })
                .orElseThrow(() -> new RuntimeException("Refresh token is not in database!"));
    }

    @PostMapping("/signup")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<String>> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        try {
            authService.registerUser(signUpRequest);
            return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(null, "User registered successfully!"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(com.example.expensetracker.dto.ApiResponse.error(e.getMessage()));
        }
    }
}
