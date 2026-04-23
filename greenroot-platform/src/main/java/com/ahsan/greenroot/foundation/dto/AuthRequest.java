package com.ahsan.greenroot.foundation.dto;

import lombok.*;

/**
 * Authentication request DTO for login.
 * @author Ahsan
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthRequest {
    private String email;
    private String password;
}
