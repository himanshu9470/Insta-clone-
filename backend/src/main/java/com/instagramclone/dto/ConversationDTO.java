package com.instagramclone.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class ConversationDTO {
    private Long otherUserId;
    private String otherUsername;
    private String otherUserAvatarUrl;
    private String lastMessageContent;
    private LocalDateTime lastMessageTimestamp;
    private long unreadCount;
}
