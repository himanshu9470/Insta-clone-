package com.instagramclone.controller;

import com.instagramclone.dto.PostDTO;
import com.instagramclone.model.User;
import com.instagramclone.service.CloudinaryService;
import com.instagramclone.service.PostService;
import com.instagramclone.service.SavedPostService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final SavedPostService savedPostService;
    private final CloudinaryService cloudinaryService;

    // Create a new post
    @PostMapping
    public ResponseEntity<PostDTO> createPost(
            @AuthenticationPrincipal User user,
            @RequestPart(value = "caption", required = false) String caption,
            @RequestPart("image") MultipartFile image) {

        try {
            // Upload image to Cloudinary
            String imageUrl = cloudinaryService.uploadImage(image, "posts/" + user.getId());

            // Create post
            PostDTO post = postService.createPost(user.getId(), caption == null ? "" : caption, imageUrl);
            return ResponseEntity.status(HttpStatus.CREATED).body(post);
        } catch (Exception e) {
            System.err.println("Error creating post:");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get a single post by ID
    @GetMapping("/{postId}")
    public ResponseEntity<PostDTO> getPostById(@PathVariable Long postId) {
        PostDTO post = postService.getPostById(postId);
        return ResponseEntity.ok(post);
    }

    // Get posts by user (with pagination)
    @GetMapping("/user/{username}")
    public ResponseEntity<Page<PostDTO>> getUserPosts(
            @PathVariable String username,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<PostDTO> posts = postService.getUserPosts(username, pageable);
        return ResponseEntity.ok(posts);
    }

    @GetMapping("/feed")
    public ResponseEntity<Page<PostDTO>> getFeed(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<PostDTO> feed = postService.getFeed(user.getId(), pageable);
        return ResponseEntity.ok(feed);
    }

    // Delete a post
    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> deletePost(
            @AuthenticationPrincipal User user,
            @PathVariable Long postId) {

        postService.deletePost(postId, user.getId());
        return ResponseEntity.noContent().build();
    }

    // Toggle save post
    @PostMapping("/{postId}/save")
    public ResponseEntity<Boolean> toggleSavePost(
            @AuthenticationPrincipal User user,
            @PathVariable Long postId) {
        boolean isSaved = savedPostService.toggleSavePost(user.getId(), postId);
        return ResponseEntity.ok(isSaved);
    }

    // Check if post is saved
    @GetMapping("/{postId}/is-saved")
    public ResponseEntity<Boolean> isPostSaved(
            @AuthenticationPrincipal User user,
            @PathVariable Long postId) {
        boolean isSaved = savedPostService.isPostSaved(user.getId(), postId);
        return ResponseEntity.ok(isSaved);
    }

    // Get saved posts
    @GetMapping("/saved")
    public ResponseEntity<Page<PostDTO>> getSavedPosts(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<PostDTO> savedPosts = savedPostService.getSavedPosts(user.getId(), pageable);
        return ResponseEntity.ok(savedPosts);
    }
}
