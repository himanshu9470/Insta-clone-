package com.instagramclone.service;

import com.instagramclone.dto.PostDTO;
import com.instagramclone.model.Post;
import com.instagramclone.model.SavedPost;
import com.instagramclone.model.User;
import com.instagramclone.repository.CommentRepository;
import com.instagramclone.repository.LikeRepository;
import com.instagramclone.repository.PostRepository;
import com.instagramclone.repository.SavedPostRepository;
import com.instagramclone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SavedPostService {

    private final SavedPostRepository savedPostRepository;
    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;

    @Transactional
    public boolean toggleSavePost(Long userId, Long postId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (savedPostRepository.existsByUserAndPost(user, post)) {
            savedPostRepository.findByUserAndPost(user, post).ifPresent(savedPostRepository::delete);
            return false;
        } else {
            SavedPost savedPost = new SavedPost();
            savedPost.setUser(user);
            savedPost.setPost(post);
            savedPostRepository.save(savedPost);
            return true;
        }
    }

    public boolean isPostSaved(Long userId, Long postId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        return savedPostRepository.existsByUserAndPost(user, post);
    }

    public Page<PostDTO> getSavedPosts(Long userId, Pageable pageable) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return savedPostRepository.findByUserOrderBySavedAtDesc(user, pageable)
                .map(savedPost -> {
                    Post post = savedPost.getPost();
                    PostDTO dto = PostDTO.fromPost(post);
                    dto.setLikeCount(likeRepository.countByPost(post));
                    dto.setCommentCount(commentRepository.countByPost(post));
                    return dto;
                });
    }
}
