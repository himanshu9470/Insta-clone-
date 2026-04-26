package com.instagramclone.dto;

import com.instagramclone.model.Notification;
import com.instagramclone.model.NotificationType;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class NotificationDTO {
    private Long id;
    private UserDTO actor;
    private NotificationType type;
    private Long postId;
    private String postImageUrl;
    private boolean isRead;
    private LocalDateTime createdAt;

    public static NotificationDTO fromNotification(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(notification.getId());
        dto.setActor(UserDTO.fromUser(notification.getActor()));
        dto.setType(notification.getType());
        dto.setRead(notification.isRead());
        dto.setCreatedAt(notification.getCreatedAt());
        
        if (notification.getPost() != null) {
            dto.setPostId(notification.getPost().getId());
            dto.setPostImageUrl(notification.getPost().getImageUrl());
        }
        
        return dto;
    }
}
