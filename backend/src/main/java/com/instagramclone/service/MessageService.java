package com.instagramclone.service;

import com.instagramclone.dto.ConversationDTO;
import com.instagramclone.dto.MessageDTO;
import com.instagramclone.model.Message;
import com.instagramclone.model.User;
import com.instagramclone.repository.MessageRepository;
import com.instagramclone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    @Transactional
    public MessageDTO sendMessage(Long senderId, Long receiverId, String content) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        Message message = new Message();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(content);

        Message savedMessage = messageRepository.save(message);
        return MessageDTO.fromMessage(savedMessage);
    }

    @Transactional
    public List<MessageDTO> getThread(Long userId1, Long userId2) {
        User user1 = userRepository.findById(userId1).orElseThrow();
        User user2 = userRepository.findById(userId2).orElseThrow();

        List<Message> thread = messageRepository.findThread(user1, user2);

        // Mark messages as read where user1 is the receiver
        for (Message m : thread) {
            if (m.getReceiver().getId().equals(userId1) && !m.isRead()) {
                m.setRead(true);
                messageRepository.save(m);
            }
        }

        return thread.stream().map(MessageDTO::fromMessage).collect(Collectors.toList());
    }

    public List<ConversationDTO> getConversations(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        List<User> chattedUsers = messageRepository.findConversationsForUser(user);

        List<ConversationDTO> conversations = new ArrayList<>();
        
        for (User otherUser : chattedUsers) {
            Message lastMessage = messageRepository.findLastMessage(user, otherUser);
            long unreadCount = messageRepository.countBySenderAndReceiverAndIsReadFalse(otherUser, user);
            
            conversations.add(new ConversationDTO(
                    otherUser.getId(),
                    otherUser.getUsername(),
                    otherUser.getAvatarUrl(),
                    lastMessage != null ? lastMessage.getContent() : "",
                    lastMessage != null ? lastMessage.getTimestamp() : null,
                    unreadCount
            ));
        }

        // Sort by last message timestamp descending
        conversations.sort((c1, c2) -> {
            if (c1.getLastMessageTimestamp() == null) return 1;
            if (c2.getLastMessageTimestamp() == null) return -1;
            return c2.getLastMessageTimestamp().compareTo(c1.getLastMessageTimestamp());
        });

        return conversations;
    }
}
