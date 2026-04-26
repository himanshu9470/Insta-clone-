package com.instagramclone.repository;

import com.instagramclone.model.Message;
import com.instagramclone.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    // Get message thread between two users
    @Query("SELECT m FROM Message m WHERE " +
           "(m.sender = :user1 AND m.receiver = :user2) OR " +
           "(m.sender = :user2 AND m.receiver = :user1) " +
           "ORDER BY m.timestamp ASC")
    List<Message> findThread(@Param("user1") User user1, @Param("user2") User user2);

    // Get unread count for a user
    long countByReceiverAndIsReadFalse(User receiver);
    
    long countBySenderAndReceiverAndIsReadFalse(User sender, User receiver);

    // Get distinct users the current user has chatted with
    @Query("SELECT DISTINCT u FROM User u WHERE " +
           "u IN (SELECT m.receiver FROM Message m WHERE m.sender = :user) OR " +
           "u IN (SELECT m.sender FROM Message m WHERE m.receiver = :user)")
    List<User> findConversationsForUser(@Param("user") User user);
    
    // Get last message between two users
    @Query("SELECT m FROM Message m WHERE " +
           "(m.sender = :user1 AND m.receiver = :user2) OR " +
           "(m.sender = :user2 AND m.receiver = :user1) " +
           "ORDER BY m.timestamp DESC LIMIT 1")
    Message findLastMessage(@Param("user1") User user1, @Param("user2") User user2);
}
