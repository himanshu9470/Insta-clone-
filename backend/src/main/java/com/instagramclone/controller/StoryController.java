package com.instagramclone.controller;

import com.instagramclone.dto.StoryDTO;
import com.instagramclone.dto.UserStoriesDTO;
import com.instagramclone.model.User;
import com.instagramclone.service.CloudinaryService;
import com.instagramclone.service.StoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/stories")
@RequiredArgsConstructor
public class StoryController {

    private final StoryService storyService;
    private final CloudinaryService cloudinaryService;

    @PostMapping
    public ResponseEntity<StoryDTO> createStory(
            @AuthenticationPrincipal User user,
            @RequestPart("image") MultipartFile image) {
        try {
            // Upload image to Cloudinary in a specific stories folder
            String imageUrl = cloudinaryService.uploadImage(image, "stories/" + user.getId());

            StoryDTO story = storyService.createStory(user.getId(), imageUrl);
            return ResponseEntity.status(HttpStatus.CREATED).body(story);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/feed")
    public ResponseEntity<List<UserStoriesDTO>> getStoriesFeed(@AuthenticationPrincipal User user) {
        try {
            List<UserStoriesDTO> feed = storyService.getStoriesFeed(user.getId());
            return ResponseEntity.ok(feed);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
