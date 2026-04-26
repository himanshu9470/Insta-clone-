package com.instagramclone.service;

import com.instagramclone.dto.UserDTO;
import com.instagramclone.model.Follow;
import com.instagramclone.model.User;
import com.instagramclone.repository.FollowRepository;
import com.instagramclone.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FollowService {

    @Autowired
    private FollowRepository followRepository;
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Transactional
    public int followUser(Long followerId, Long followingId) {
        if (followerId.equals(followingId)) {
            throw new RuntimeException("You cannot follow yourself");
        }
        
        User follower = userRepository.findById(followerId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User following = userRepository.findById(followingId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!followRepository.existsByFollowerAndFollowing(follower, following)) {
            Follow follow = new Follow();
            follow.setFollower(follower);
            follow.setFollowing(following);
            followRepository.save(follow);
            
            notificationService.createNotification(
                following, follower, com.instagramclone.model.NotificationType.FOLLOW, null);
        }
        
        return (int) followRepository.countByFollowing(following);
    }

    @Transactional
    public int unfollowUser(Long followerId, Long followingId) {
        User follower = userRepository.findById(followerId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User following = userRepository.findById(followingId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        followRepository.deleteByFollowerAndFollowing(follower, following);
        
        return (int) followRepository.countByFollowing(following);
    }

    public List<UserDTO> getFollowers(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return followRepository.findByFollowing(user).stream()
                .map(follow -> UserDTO.fromUser(follow.getFollower()))
                .collect(Collectors.toList());
    }

    public List<UserDTO> getFollowing(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return followRepository.findByFollower(user).stream()
                .map(follow -> UserDTO.fromUser(follow.getFollowing()))
                .collect(Collectors.toList());
    }
    
    public boolean isFollowing(Long followerId, Long followingId) {
        User follower = userRepository.findById(followerId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User following = userRepository.findById(followingId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return followRepository.existsByFollowerAndFollowing(follower, following);
    }
}
