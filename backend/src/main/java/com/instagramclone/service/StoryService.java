package com.instagramclone.service;

import com.instagramclone.dto.StoryDTO;
import com.instagramclone.dto.UserStoriesDTO;
import com.instagramclone.model.Follow;
import com.instagramclone.model.Story;
import com.instagramclone.model.User;
import com.instagramclone.repository.FollowRepository;
import com.instagramclone.repository.StoryRepository;
import com.instagramclone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StoryService {

    private final StoryRepository storyRepository;
    private final UserRepository userRepository;
    private final FollowRepository followRepository;

    @Transactional
    public StoryDTO createStory(Long userId, String imageUrl) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Story story = new Story();
        story.setImageUrl(imageUrl);
        story.setUser(user);

        Story savedStory = storyRepository.save(story);
        return StoryDTO.fromStory(savedStory);
    }

    public List<UserStoriesDTO> getStoriesFeed(Long userId) {
        User currentUser = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Get users that current user follows
        List<User> usersToFetchStoriesFor = followRepository.findByFollower(currentUser).stream()
                .map(Follow::getFollowing)
                .collect(Collectors.toList());

        // Always include current user
        usersToFetchStoriesFor.add(currentUser);

        // Fetch active stories
        List<Story> activeStories = storyRepository.findByUserInAndExpiresAtAfterOrderByCreatedAtDesc(
                usersToFetchStoriesFor, LocalDateTime.now());

        // Group stories by user
        Map<User, List<Story>> storiesByUser = activeStories.stream()
                .collect(Collectors.groupingBy(Story::getUser));

        List<UserStoriesDTO> feed = new ArrayList<>();

        // Process grouped stories
        for (Map.Entry<User, List<Story>> entry : storiesByUser.entrySet()) {
            User user = entry.getKey();
            List<Story> userStories = entry.getValue();

            UserStoriesDTO dto = new UserStoriesDTO();
            dto.setUserId(user.getId());
            dto.setUsername(user.getUsername());
            dto.setAvatarUrl(user.getAvatarUrl());
            dto.setStories(userStories.stream().map(StoryDTO::fromStory).collect(Collectors.toList()));
            
            feed.add(dto);
        }

        // Sort so current user is always first if they have a story
        feed.sort((a, b) -> {
            if (a.getUserId().equals(currentUser.getId())) return -1;
            if (b.getUserId().equals(currentUser.getId())) return 1;
            return 0; // The rest maintains relative order
        });

        return feed;
    }
}
