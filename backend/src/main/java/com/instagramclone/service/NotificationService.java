package com.instagramclone.service;

import com.instagramclone.dto.NotificationDTO;
import com.instagramclone.model.Notification;
import com.instagramclone.model.NotificationType;
import com.instagramclone.model.Post;
import com.instagramclone.model.User;
import com.instagramclone.repository.NotificationRepository;
import com.instagramclone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Transactional
    public void createNotification(User recipient, User actor, NotificationType type, Post post) {
        if (recipient.getId().equals(actor.getId())) {
            return; // Don't notify users of their own actions
        }

        Notification notification = new Notification();
        notification.setRecipient(recipient);
        notification.setActor(actor);
        notification.setType(type);
        notification.setPost(post);
        
        notificationRepository.save(notification);
    }

    public Page<NotificationDTO> getUserNotifications(Long userId, Pageable pageable) {
        User recipient = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        return notificationRepository.findByRecipientOrderByCreatedAtDesc(recipient, pageable)
                .map(NotificationDTO::fromNotification);
    }

    public long getUnreadCount(Long userId) {
        User recipient = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        return notificationRepository.countByRecipientAndIsReadFalse(recipient);
    }

    @Transactional
    public void markAsRead(Long notificationId, Long userId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
                
        if (!notification.getRecipient().getId().equals(userId)) {
            throw new RuntimeException("Not authorized to modify this notification");
        }
        
        notification.setRead(true);
        notificationRepository.save(notification);
    }
    
    @Transactional
    public void markAllAsRead(Long userId) {
        User recipient = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        notificationRepository.findByRecipientOrderByCreatedAtDesc(recipient, Pageable.unpaged())
                .forEach(n -> {
                    if (!n.isRead()) {
                        n.setRead(true);
                    }
                });
    }
}
