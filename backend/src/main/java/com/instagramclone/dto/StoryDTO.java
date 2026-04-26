package com.instagramclone.dto;

import com.instagramclone.model.Story;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class StoryDTO {
    private Long id;
    private String imageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime expiresAt;

    public static StoryDTO fromStory(Story story) {
        StoryDTO dto = new StoryDTO();
        dto.setId(story.getId());
        dto.setImageUrl(story.getImageUrl());
        dto.setCreatedAt(story.getCreatedAt());
        dto.setExpiresAt(story.getExpiresAt());
        return dto;
    }
}
