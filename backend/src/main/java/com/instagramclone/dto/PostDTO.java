package com.instagramclone.dto;

import com.instagramclone.model.Post;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostDTO {
    private Long id;
    private String imageUrl;
    private String caption;
    private UserDTO user;
    private long likeCount;
    private long commentCount;
    private boolean likedByCurrentUser;
    private LocalDateTime createdAt;

    public static PostDTO fromPost(Post post) {
        PostDTO dto = new PostDTO();
        dto.setId(post.getId());
        dto.setImageUrl(post.getImageUrl());
        dto.setCaption(post.getCaption());
        dto.setUser(UserDTO.fromUser(post.getUser()));
        dto.setCreatedAt(post.getCreatedAt());
        dto.setLikeCount(0); // Will be set by service
        dto.setCommentCount(0); // Will be set by service
        dto.setLikedByCurrentUser(false); // Will be set by service
        return dto;
    }
}
