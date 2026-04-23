package com.ahsan.greenroot.identity.gateway;

import com.ahsan.greenroot.foundation.dto.*;
import com.ahsan.greenroot.identity.domain.AppUser;
import com.ahsan.greenroot.identity.logic.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Auth gateway — handles registration, login, and profile endpoints.
 * @author Ahsan
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthGateway {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(ApiResponse.ok("Registration successful", response));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@RequestBody AuthRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.ok("Login successful", response));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse> getProfile(Authentication authentication) {
        AppUser user = authService.getProfile(authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("Profile fetched", user));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse> updateProfile(Authentication authentication,
                                                      @RequestBody AppUser updatedData) {
        AppUser user = authService.updateProfile(authentication.getName(), updatedData);
        return ResponseEntity.ok(ApiResponse.ok("Profile updated", user));
    }
}
