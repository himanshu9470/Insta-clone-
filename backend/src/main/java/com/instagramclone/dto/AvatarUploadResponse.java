package com.instagramclone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AvatarUploadResponse {

    private boolean success;
    private String avatarUrl;
    private String error;

    public AvatarUploadResponse(boolean success, String error) {
        this.success = success;
        this.error = error;
    }
}
