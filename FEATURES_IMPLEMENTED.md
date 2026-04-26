# 🚀 Instagram Clone — Features Implemented

This document summarizes all the features, components, and backend architecture that have been successfully implemented so far across **Phase 0 to Phase 3**.

---

## ✅ Phase 0 & 1: Backend Foundation & Security

### Tech Stack
- **Framework:** Spring Boot 3.4.4 (Java 17/21 compatible)
- **Database:** PostgreSQL (Hosted on Neon.tech)
- **Security:** Spring Security with JWT (JSON Web Tokens)
- **Object Mapping:** Hibernate / Spring Data JPA
- **Utilities:** Lombok (v1.18.38)

### Core Features Implemented
1. **Database Schema:** 
   - 5 core tables defined with JPA Entities: `users`, `posts`, `likes`, `comments`, `follows`.
   - Automatic timestamping (`createdAt`, `updatedAt`) using `@PrePersist` and `@PreUpdate`.
2. **Stateless Authentication System:**
   - JWT generation, validation, and parsing via `JwtUtil`.
   - Password hashing using `BCryptPasswordEncoder`.
   - Stateless session management (CSRF disabled).
   - `JwtAuthenticationFilter` intercepts requests to validate Bearer tokens.
3. **Auth Endpoints (`/api/auth`):**
   - `POST /register`: Accepts email, full name, username, and password. Creates user and returns JWT.
   - `POST /login`: Validates credentials and returns JWT.
4. **CORS Configuration:**
   - Configured globally to allow cross-origin requests from the React frontend (`http://localhost:5173`).

---

## ✅ Phase 2: Frontend Authentication System

### Tech Stack
- **Framework:** React + Vite (v5.4.11 for Node 20+ compatibility)
- **Routing:** React Router DOM (v6)
- **HTTP Client:** Axios
- **Styling:** Pure CSS (Custom properties, dark theme, Instagram gradients)

### Core Features Implemented
1. **Global State Management:**
   - `AuthContext`: Manages login state, stores user data and JWT token in `localStorage`.
2. **Axios Interceptors (`api.js`):**
   - **Request Interceptor:** Automatically attaches the `Bearer` token to all outgoing API requests.
   - **Response Interceptor:** Detects `401 Unauthorized` errors (expired tokens) and logs the user out gracefully.
3. **Route Protection:**
   - `PrivateRoute.jsx`: Prevents unauthenticated users from viewing protected pages (redirects to Login).
   - `PublicRoute.jsx`: Prevents logged-in users from seeing the Login/Register pages (redirects to Home).
4. **Auth Pages & UI:**
   - **Login Page:** Custom floating-label inputs, form validation, and error shake animations.
   - **Register Page:** 4-field registration with instant validation and dynamic error messaging.
   - **Home Page:** Welcome dashboard showing current user info and a dynamic development roadmap.
   - **Navbar:** Sticky top navigation with gradient user avatar and a seamless logout function.

---

## ✅ Phase 3: User Profile System

### Backend Updates
1. **Cloudinary Integration:**
   - Configured `CloudinaryService` to accept `MultipartFile` uploads and store them securely in the cloud.
2. **Profile Endpoints (`/api/users`):**
   - `GET /me`: Returns the currently authenticated user with stats.
   - `GET /{username}`: Fetches public profile data for any user.
   - `PUT /profile`: Allows users to update their Full Name and Bio.
   - `POST /avatar`: Uploads an image to Cloudinary and updates the user's `avatarUrl`.
3. **Database Aggregations:**
   - Added JPQL count queries in `PostRepository` and `FollowRepository` to calculate a user's total Posts, Followers, and Following stats dynamically.

### Frontend Updates
1. **Profile Page (`Profile.jsx`):**
   - Responsive layout featuring a large circular avatar with a brand gradient ring.
   - Displays real-time user stats (Posts, Followers, Following) fetched from the backend.
   - Differentiates between viewing your "Own Profile" (shows Edit/Upload buttons) vs. "Other Profiles" (shows Follow button).
2. **Avatar Upload System:**
   - File input restricted to images (< 5MB).
   - Shows a loading spinner overlay over the avatar while the image uploads to Cloudinary.
   - Updates the avatar globally across the app (Navbar and Profile) instantly upon success.
3. **Edit Profile Modal (`EditProfileModal.jsx`):**
   - Elegant dark-themed modal with a blur backdrop.
   - Allows updating Full Name and a Bio (with a 500-character counter).
   - Saves changes via the `PUT /profile` endpoint and updates the UI without a page reload.

---

## ✅ Phase 4: Post Creation System

### Backend Updates
1. **Post Endpoints (`/api/posts`):**
   - `POST /api/posts`: Allows users to create a new post by uploading an image and providing a caption.
   - `GET /api/posts/{postId}`: Retrieves a specific post by ID.
   - `GET /api/posts/user/{username}`: Retrieves paginated posts for a specific user.
   - `DELETE /api/posts/{postId}`: Allows users to delete their own posts.
2. **Cloudinary Integration:**
   - Image uploads are routed through Cloudinary. *Note: If `cloud-name` is missing in `application.yml`, the system automatically falls back to a mock sample image to prevent 500 errors during testing.*

### Frontend Updates
1. **Create Post Page (`CreatePost.jsx`):**
   - A dedicated page for creating new posts.
   - Features local image preview using `URL.createObjectURL` before uploading.
   - Includes validation for image types and file sizes (max 10MB).
   - Provides a textarea for captions with a 2200 character limit counter.
2. **Post Card Component (`PostCard.jsx`):**
   - A reusable component to display individual posts.
   - Includes the user's avatar, username, timestamp (using `date-fns`), the image, action buttons (like/comment), and the caption.
3. **Profile Page Grid:**
   - The "Coming Soon" placeholder on the Profile page was replaced with a responsive 3-column CSS grid.
   - Automatically fetches and displays the user's posts when visiting their profile.

---

## ✅ Phase 5: Feed System & Interactions

### Backend Updates
1. **Feed & Posts:**
   - `GET /api/posts/feed`: Returns a paginated list of posts from the current user and users they follow.
2. **Likes System (`LikeController`, `LikeService`):**
   - `POST /api/posts/{id}/like`: Likes a post.
   - `DELETE /api/posts/{id}/like`: Unlikes a post.
   - `GET /api/posts/{id}/likes/count`: Gets total likes for a post.
3. **Comments System (`CommentController`, `CommentService`):**
   - `POST /api/posts/{id}/comments`: Adds a comment to a post.
   - `GET /api/posts/{id}/comments`: Gets paginated comments for a post.
   - `DELETE /api/posts/comments/{id}`: Deletes a comment.
4. **Follow System (`FollowController`, `FollowService`):**
   - `POST /api/users/{id}/follow`: Follows a user.
   - `DELETE /api/users/{id}/follow`: Unfollows a user.
   - `GET /api/users/{id}/followers` & `/following`: Gets follow lists.
   - `GET /api/users/{id}/is-following`: Checks if the current user follows another user.

### Frontend Updates
1. **Feed Page (`Feed.jsx`):**
   - Implemented an infinite scrolling feed page.
   - Automatically loads more posts when scrolling near the bottom.
   - Displays a clean empty state encouraging users to follow others if no posts exist.
2. **Post Card Enhancements (`PostCard.jsx`):**
   - Added interactive like/unlike buttons with heart animations.
   - Added a comment button that opens a new `CommentModal`.
   - Real-time updates for like and comment counts.
3. **Comment Modal (`CommentModal.jsx`):**
   - A scrollable popup to view existing comments and add new ones.
4. **Profile Page (`Profile.jsx`):**
   - Added a Follow/Following toggle button on other users' profiles.
   - Real-time following status checks.

---

---

## ✅ Phase 6: Polish - Search System

### Backend Updates
- **User Search Endpoint (`UserController`):**
  - Added `GET /api/users/search?query={query}`
  - Searches for users by either username or full name (case-insensitive).
  - Automatically filters out the currently authenticated user from the results.

### Frontend Updates
- **Search Page (`Search.jsx`):**
  - Built a dedicated Search interface.
  - Implemented client-side debouncing (500ms) on the search input to optimize API calls.
  - Displays search results dynamically (Avatar, Username, Full Name).
  - Users can click on any result to navigate directly to that user's profile and follow them.
- **Navigation (`Navbar.jsx`):**
  - Added a search icon link to the global navigation bar for quick access.

---

## ✅ Phase 7: Polish - Notification System

### Backend Updates
- **Notification Core:**
  - Added `Notification` entity and `NotificationType` enum (`LIKE`, `COMMENT`, `FOLLOW`).
  - Implemented `NotificationService` to handle creation and marking as read.
  - Integrated hooks into `LikeService`, `CommentService`, and `FollowService` to trigger notifications on user interactions.
- **API Endpoints (`NotificationController`):**
  - `GET /api/notifications` (paginated fetch)
  - `GET /api/notifications/unread-count` (for the badge)
  - `PUT /api/notifications/{id}/read`
  - `PUT /api/notifications/read-all`

### Frontend Updates
- **Notifications UI (`Notifications.jsx`):**
  - Displays a clean feed of recent activity.
  - Highlights unread notifications.
  - Clicking a notification routes the user to the relevant profile.
- **Navbar Integration:**
  - Added a Bell icon with a dynamic red badge displaying unread counts.
  - Set up a 30-second polling interval to fetch the unread count without manual page refreshes.
- **Followers/Following Lists (`FollowListModal.jsx`):**
  - Added a sleek modal popup to view any user's followers or accounts they are following.
  - Clicking a user inside the modal instantly navigates to their profile.

---

### What's Next? (Remaining Polish)
- **Mobile Responsiveness:** Layout improvements for mobile devices.
- **Deployment:** Production deployment setup.
