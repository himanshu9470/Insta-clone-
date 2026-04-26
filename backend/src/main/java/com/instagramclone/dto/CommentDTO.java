package com.instagramclone.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class CommentDTO {
    private Long id;
    private String text;
    private UserDTO user;
    private LocalDateTime createdAt;
}
