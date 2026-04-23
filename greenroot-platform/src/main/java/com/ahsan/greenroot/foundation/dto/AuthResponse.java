package com.ahsan.greenroot.foundation.dto;

import lombok.*;

/**
 * Authentication response DTO — returns JWT token and user info.
 * @author Ahsan
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private Long userId;
    private String fullName;
    private String email;
    private String role;
}
