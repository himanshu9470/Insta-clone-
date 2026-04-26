package com.instagramclone.controller;

import com.instagramclone.dto.AvatarUploadResponse;
import com.instagramclone.dto.UpdateProfileRequest;
import com.instagramclone.dto.UserDTO;
import com.instagramclone.model.User;
import com.instagramclone.service.CloudinaryService;
import com.instagramclone.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final CloudinaryService cloudinaryService;

    /**
     * GET /api/users/me — Get current authenticated user
     */
    @GetMapping("/users/me")
    public ResponseEntity<UserDTO> getCurrentUser(@AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(buildUserDTO(currentUser));
    }

    /**
     * GET /api/users/{username} — Get user profile by username
     */
    @GetMapping("/users/{username}")
    public ResponseEntity<UserDTO> getUserByUsername(
            @PathVariable String username,
            @AuthenticationPrincipal User currentUser) {
        try {
            User user = userService.findByUsername(username);
            UserDTO dto = buildUserDTO(user);
            // TODO: set isFollowing when follow system is built
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * PUT /api/users/profile — Update current user's profile (fullName, bio)
     */
    @PutMapping("/users/profile")
    public ResponseEntity<UserDTO> updateProfile(
            @AuthenticationPrincipal User currentUser,
            @Valid @RequestBody UpdateProfileRequest request) {
        User updatedUser = userService.updateProfile(currentUser.getId(), request);
        return ResponseEntity.ok(buildUserDTO(updatedUser));
    }

    /**
     * POST /api/users/avatar — Upload avatar image to Cloudinary
     */
    @PostMapping("/users/avatar")
    public ResponseEntity<AvatarUploadResponse> uploadAvatar(
            @AuthenticationPrincipal User currentUser,
            @RequestParam("file") MultipartFile file) {
        try {
            String imageUrl = cloudinaryService.uploadImage(file, "avatars");
            userService.updateAvatar(currentUser.getId(), imageUrl);

            AvatarUploadResponse response = new AvatarUploadResponse();
            response.setAvatarUrl(imageUrl);
            response.setSuccess(true);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new AvatarUploadResponse(false, e.getMessage()));
        }
    }

    /**
     * GET /api/users/search — Search users by username or fullName
     */
    @GetMapping("/users/search")
    public ResponseEntity<List<UserDTO>> searchUsers(
            @RequestParam String query,
            @AuthenticationPrincipal User currentUser) {
        // Find matching users and exclude the current user from results
        List<UserDTO> results = userService.searchUsers(query).stream()
                .filter(u -> !u.getId().equals(currentUser.getId()))
                .map(this::buildUserDTO)
                .toList();
        return ResponseEntity.ok(results);
    }

    /**
     * GET /api/users/suggestions — Get user suggestions
     */
    @GetMapping("/users/suggestions")
    public ResponseEntity<List<UserDTO>> getSuggestions(
            @AuthenticationPrincipal User currentUser,
            @RequestParam(defaultValue = "5") int limit) {
        
        List<UserDTO> suggestions = userService.getSuggestions(currentUser.getId(), limit).stream()
                .map(this::buildUserDTO)
                .toList();
        
        return ResponseEntity.ok(suggestions);
    }

    /**
     * GET /api/health — Public health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "service", "Instagram Clone API",
                "version", "1.0.0"
        ));
    }

    // --- Helper ---
    private UserDTO buildUserDTO(User user) {
        UserDTO dto = UserDTO.fromUser(user);
        dto.setPostCount(userService.getPostCount(user));
        dto.setFollowerCount(userService.getFollowerCount(user));
        dto.setFollowingCount(userService.getFollowingCount(user));
        return dto;
    }
}
