package com.instagramclone.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PostCreateRequest {

    @NotBlank(message = "Caption cannot be empty")
    @Size(max = 2200, message = "Caption must be less than 2200 characters")
    private String caption;

    // image will be handled separately as MultipartFile
}
