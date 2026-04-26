package com.instagramclone.dto;

import lombok.Data;
import java.util.List;

@Data
public class UserStoriesDTO {
    private Long userId;
    private String username;
    private String avatarUrl;
    private List<StoryDTO> stories;
}
