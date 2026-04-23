package com.ahsan.greenroot.foundation.dto;

import lombok.*;

/**
 * Registration request DTO.
 * @author Ahsan
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {
    private String fullName;
    private String email;
    private String password;
    private String phone;
}
