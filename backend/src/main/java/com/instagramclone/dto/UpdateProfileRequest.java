package com.instagramclone.dto;

import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileRequest {

    @Size(max = 100, message = "Full name must be less than 100 characters")
    private String fullName;

    @Size(max = 500, message = "Bio must be less than 500 characters")
    private String bio;
}
