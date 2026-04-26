package com.instagramclone.service;

import com.instagramclone.dto.CommentDTO;
import com.instagramclone.dto.UserDTO;
import com.instagramclone.model.Comment;
import com.instagramclone.model.Post;
import com.instagramclone.model.User;
import com.instagramclone.repository.CommentRepository;
import com.instagramclone.repository.PostRepository;
import com.instagramclone.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Transactional
    public CommentDTO addComment(Long postId, Long userId, String text) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Comment comment = new Comment();
        comment.setText(text);
        comment.setPost(post);
        comment.setUser(user);
        
        Comment saved = commentRepository.save(comment);
        
        notificationService.createNotification(
            post.getUser(), user, com.instagramclone.model.NotificationType.COMMENT, post);
        
        CommentDTO dto = new CommentDTO();
        dto.setId(saved.getId());
        dto.setText(saved.getText());
        dto.setCreatedAt(saved.getCreatedAt());
        dto.setUser(UserDTO.fromUser(user));
        
        return dto;
    }

    public Page<CommentDTO> getComments(Long postId, Pageable pageable) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        
        return commentRepository.findByPostOrderByCreatedAtDesc(post, pageable)
                .map(comment -> {
                    CommentDTO dto = new CommentDTO();
                    dto.setId(comment.getId());
                    dto.setText(comment.getText());
                    dto.setCreatedAt(comment.getCreatedAt());
                    dto.setUser(UserDTO.fromUser(comment.getUser()));
                    return dto;
                });
    }

    @Transactional
    public void deleteComment(Long commentId, Long userId) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found"));
        
        if (!comment.getUser().getId().equals(userId) && 
            !comment.getPost().getUser().getId().equals(userId)) {
            throw new RuntimeException("You don't have permission to delete this comment");
        }
        
        commentRepository.delete(comment);
    }
}
