package com.instagramclone.controller;

import com.instagramclone.dto.UserDTO;
import com.instagramclone.model.User;
import com.instagramclone.service.FollowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class FollowController {

    @Autowired
    private FollowService followService;

    @PostMapping("/{userId}/follow")
    public ResponseEntity<FollowResponse> followUser(
            @AuthenticationPrincipal User currentUser,
            @PathVariable Long userId) {
        
        int followerCount = followService.followUser(currentUser.getId(), userId);
        return ResponseEntity.ok(new FollowResponse(true, followerCount));
    }

    @DeleteMapping("/{userId}/follow")
    public ResponseEntity<FollowResponse> unfollowUser(
            @AuthenticationPrincipal User currentUser,
            @PathVariable Long userId) {
        
        int followerCount = followService.unfollowUser(currentUser.getId(), userId);
        return ResponseEntity.ok(new FollowResponse(false, followerCount));
    }

    @GetMapping("/{userId}/followers")
    public ResponseEntity<List<UserDTO>> getFollowers(@PathVariable Long userId) {
        return ResponseEntity.ok(followService.getFollowers(userId));
    }

    @GetMapping("/{userId}/following")
    public ResponseEntity<List<UserDTO>> getFollowing(@PathVariable Long userId) {
        return ResponseEntity.ok(followService.getFollowing(userId));
    }
    
    @GetMapping("/{userId}/is-following")
    public ResponseEntity<Boolean> isFollowing(
            @AuthenticationPrincipal User currentUser,
            @PathVariable Long userId) {
        return ResponseEntity.ok(followService.isFollowing(currentUser.getId(), userId));
    }
    
    static class FollowResponse {
        private boolean following;
        private int followerCount;
        
        public FollowResponse(boolean following, int followerCount) {
            this.following = following;
            this.followerCount = followerCount;
        }
        
        public boolean isFollowing() { return following; }
        public int getFollowerCount() { return followerCount; }
    }
}
