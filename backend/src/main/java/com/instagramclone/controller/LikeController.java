package com.instagramclone.controller;

import com.instagramclone.model.User;
import com.instagramclone.service.LikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts")
public class LikeController {

    @Autowired
    private LikeService likeService;

    @PostMapping("/{postId}/like")
    public ResponseEntity<LikeResponse> likePost(
            @AuthenticationPrincipal User user,
            @PathVariable Long postId) {
        
        int likeCount = likeService.likePost(postId, user.getId());
        return ResponseEntity.ok(new LikeResponse(true, likeCount));
    }

    @DeleteMapping("/{postId}/like")
    public ResponseEntity<LikeResponse> unlikePost(
            @AuthenticationPrincipal User user,
            @PathVariable Long postId) {
        
        int likeCount = likeService.unlikePost(postId, user.getId());
        return ResponseEntity.ok(new LikeResponse(false, likeCount));
    }

    @GetMapping("/{postId}/likes/count")
    public ResponseEntity<Integer> getLikeCount(@PathVariable Long postId) {
        int count = likeService.getLikeCount(postId);
        return ResponseEntity.ok(count);
    }
    
    // Inner class for response
    static class LikeResponse {
        private boolean liked;
        private int likeCount;
        
        public LikeResponse(boolean liked, int likeCount) {
            this.liked = liked;
            this.likeCount = likeCount;
        }
        
        public boolean isLiked() { return liked; }
        public int getLikeCount() { return likeCount; }
    }
}
