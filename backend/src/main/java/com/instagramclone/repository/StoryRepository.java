package com.instagramclone.repository;

import com.instagramclone.model.Story;
import com.instagramclone.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface StoryRepository extends JpaRepository<Story, Long> {
    
    // Find all active stories for a specific list of users
    List<Story> findByUserInAndExpiresAtAfterOrderByCreatedAtDesc(List<User> users, LocalDateTime currentTime);
    
    // Find active stories for a single user
    List<Story> findByUserAndExpiresAtAfterOrderByCreatedAtDesc(User user, LocalDateTime currentTime);
}
