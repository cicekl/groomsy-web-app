package com.project.groomsy.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.groomsy.dto.request.user.LoginUserDTO;
import com.project.groomsy.dto.request.user.RegisterUserDTO;
import com.project.groomsy.dto.response.user.UserResponseDTO;
import com.project.groomsy.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> register (@Valid @RequestBody RegisterUserDTO dto) {
        UserResponseDTO response = authService.register(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> login(@Valid @RequestBody LoginUserDTO dto) {
        UserResponseDTO response = authService.login(dto);

        return ResponseEntity.ok(response);
    }
}
