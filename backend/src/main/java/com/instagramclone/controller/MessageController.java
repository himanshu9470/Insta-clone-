package com.instagramclone.controller;

import com.instagramclone.dto.ConversationDTO;
import com.instagramclone.dto.MessageDTO;
import com.instagramclone.model.User;
import com.instagramclone.repository.UserRepository;
import com.instagramclone.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<MessageDTO> sendMessage(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, Object> payload) {
        
        Long receiverId = null;
        if (payload.containsKey("receiverId")) {
            receiverId = Long.valueOf(payload.get("receiverId").toString());
        } else if (payload.containsKey("username")) {
            String username = payload.get("username").toString();
            User receiver = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("Receiver not found"));
            receiverId = receiver.getId();
        } else {
            return ResponseEntity.badRequest().build();
        }

        String content = payload.get("content").toString();
        
        MessageDTO message = messageService.sendMessage(user.getId(), receiverId, content);
        return ResponseEntity.ok(message);
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<ConversationDTO>> getConversations(@AuthenticationPrincipal User user) {
        List<ConversationDTO> conversations = messageService.getConversations(user.getId());
        return ResponseEntity.ok(conversations);
    }

    @GetMapping("/{username}")
    public ResponseEntity<List<MessageDTO>> getThread(
            @AuthenticationPrincipal User user,
            @PathVariable String username) {
        
        User otherUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        List<MessageDTO> thread = messageService.getThread(user.getId(), otherUser.getId());
        return ResponseEntity.ok(thread);
    }
}
