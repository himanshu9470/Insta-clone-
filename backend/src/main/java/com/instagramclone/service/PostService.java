package com.instagramclone.service;

import com.instagramclone.dto.PostDTO;
import com.instagramclone.model.Post;
import com.instagramclone.model.User;
import com.instagramclone.repository.CommentRepository;
import com.instagramclone.repository.LikeRepository;
import com.instagramclone.repository.PostRepository;
import com.instagramclone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;

    @Transactional
    public PostDTO createPost(Long userId, String caption, String imageUrl) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = new Post();
        post.setCaption(caption);
        post.setImageUrl(imageUrl);
        post.setUser(user);

        Post savedPost = postRepository.save(post);
        return PostDTO.fromPost(savedPost);
    }

    public PostDTO getPostById(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        PostDTO postDTO = PostDTO.fromPost(post);
        postDTO.setLikeCount(likeRepository.countByPost(post));
        postDTO.setCommentCount(commentRepository.countByPost(post));

        return postDTO;
    }

    public Page<PostDTO> getUserPosts(String username, Pageable pageable) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Page<Post> posts = postRepository.findByUserOrderByCreatedAtDesc(user, pageable);

        return posts.map(post -> {
            PostDTO dto = PostDTO.fromPost(post);
            dto.setLikeCount(likeRepository.countByPost(post));
            dto.setCommentCount(commentRepository.countByPost(post));
            return dto;
        });
    }

    public Page<PostDTO> getFeed(Long userId, Pageable pageable) {
        Page<Post> posts = postRepository.findFeedPosts(userId, pageable);
        
        return posts.map(post -> {
            PostDTO dto = PostDTO.fromPost(post);
            dto.setLikeCount(likeRepository.countByPost(post));
            dto.setCommentCount(commentRepository.countByPost(post));
            dto.setLikedByCurrentUser(likeRepository.existsByUserAndPost(
                userRepository.findById(userId).get(), post));
            return dto;
        });
    }

    @Transactional
    public void deletePost(Long postId, Long userId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!post.getUser().getId().equals(userId)) {
            throw new RuntimeException("You don't have permission to delete this post");
        }

        postRepository.delete(post);
    }
}
