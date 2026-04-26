# 📄 Instagram Clone — Phase 0 & 1 Documentation

> **Project:** Instagram Clone (Web-Only)  
> **Date:** April 25, 2026  
> **Phase:** 0 (Planning & Setup) + 1 (Backend Foundation)  
> **Status:** ✅ Completed & Verified

---

## 🛠️ Tech Stack Used

| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 (target) / 25 (runtime) | Backend language |
| Spring Boot | 3.4.4 | Backend framework |
| Spring Security | 6.x | Authentication & authorization |
| Spring Data JPA | 3.x | Database ORM |
| PostgreSQL | 16 (Neon.tech) | Cloud database |
| Lombok | 1.18.38 | Boilerplate reduction |
| jjwt | 0.12.5 | JWT token handling |
| Cloudinary SDK | 1.36.0 | Image upload (configured for future use) |
| Maven | 3.9.10 | Build tool |

---

## 📁 Complete File Structure Created

```
d:\Instagram clone\
└── backend\
    ├── pom.xml
    ├── mvnw
    ├── mvnw.cmd
    ├── .mvn\
    │   └── wrapper\
    │       └── maven-wrapper.properties
    │
    └── src\main\
        ├── resources\
        │   └── application.yml
        │
        └── java\com\instagramclone\
            │
            ├── InstagramCloneApplication.java
            │
            ├── config\
            │   ├── SecurityConfig.java
            │   ├── JwtUtil.java
            │   ├── JwtAuthenticationFilter.java
            │   ├── CorsConfig.java
            │   └── CloudinaryConfig.java
            │
            ├── controller\
            │   ├── AuthController.java
            │   └── UserController.java
            │
            ├── service\
            │   ├── UserService.java
            │   ├── AuthService.java
            │   └── CloudinaryService.java
            │
            ├── model\
            │   ├── User.java
            │   ├── Post.java
            │   ├── Like.java
            │   ├── Comment.java
            │   └── Follow.java
            │
            ├── repository\
            │   ├── UserRepository.java
            │   ├── PostRepository.java
            │   ├── LikeRepository.java
            │   ├── CommentRepository.java
            │   └── FollowRepository.java
            │
            ├── dto\
            │   ├── RegisterRequest.java
            │   ├── LoginRequest.java
            │   ├── AuthResponse.java
            │   ├── UserDTO.java
            │   └── PostDTO.java
            │
            └── exception\
                └── GlobalExceptionHandler.java
```

**Total: 27 Java source files + 1 YAML config + Maven wrapper files**

---

## 📝 Detailed File Descriptions

### 1. Root Configuration

#### `pom.xml`
- Maven project configuration file
- Parent: `spring-boot-starter-parent:3.4.4`
- Group ID: `com.instagramclone`
- Dependencies: Spring Web, Data JPA, Security, Validation, PostgreSQL, Lombok, jjwt, Cloudinary
- Includes `maven-compiler-plugin` with Lombok annotation processor path

#### `application.yml`
- **Database:** Connects to Neon.tech PostgreSQL (`ep-restless-waterfall-abfgcgj7.eu-west-2.aws.neon.tech`)
- **JPA:** Hibernate `ddl-auto: update` (auto-creates tables), SQL logging enabled
- **JWT:** Secret key configured, token expiry set to 24 hours (86400000ms)
- **Cloudinary:** API key and secret configured, cloud name pending
- **Server:** Runs on port 8080
- **File Upload:** Max 10MB file size

---

### 2. Main Application

#### `InstagramCloneApplication.java`
- Entry point of the Spring Boot application
- Uses `@SpringBootApplication` annotation
- Runs embedded Tomcat server on port 8080

---

### 3. Entity Models (`model/`)

#### `User.java`
- **Table:** `users`
- **Fields:** id, username (unique, max 30 chars), email (unique), password, fullName, bio (max 500 chars), avatarUrl, createdAt, updatedAt
- **Implements:** `UserDetails` (Spring Security interface) for JWT authentication
- **Features:** Auto-timestamps via `@PrePersist` and `@PreUpdate`

#### `Post.java`
- **Table:** `posts`
- **Fields:** id, imageUrl, caption (max 2200 chars — Instagram limit), user (ManyToOne FK), createdAt, updatedAt
- **Relationship:** Each post belongs to one user

#### `Like.java`
- **Table:** `likes`
- **Fields:** id, user (ManyToOne FK), post (ManyToOne FK), createdAt
- **Constraint:** Unique on `(user_id, post_id)` — a user can only like a post once

#### `Comment.java`
- **Table:** `comments`
- **Fields:** id, text (max 1000 chars), user (ManyToOne FK), post (ManyToOne FK), createdAt
- **Relationship:** Each comment belongs to one user and one post

#### `Follow.java`
- **Table:** `follows`
- **Fields:** id, follower (ManyToOne FK), following (ManyToOne FK), createdAt
- **Constraint:** Unique on `(follower_id, following_id)` — no duplicate follows

---

### 4. Repository Interfaces (`repository/`)

#### `UserRepository.java`
- `findByUsername(String)` — Find user by username
- `findByEmail(String)` — Find user by email
- `existsByUsername(String)` — Check if username is taken
- `existsByEmail(String)` — Check if email is registered
- `searchUsers(String query)` — Case-insensitive search by username or full name (JPQL query)

#### `PostRepository.java`
- `findByUserOrderByCreatedAtDesc(User, Pageable)` — Get user's posts (paginated)
- `findFeedPosts(List<Long> userIds, Pageable)` — Get feed posts from specific users (JPQL)
- `countByUser(User)` — Count user's total posts

#### `LikeRepository.java`
- `findByUserAndPost(User, Post)` — Find specific like
- `existsByUserAndPost(User, Post)` — Check if user liked a post
- `countByPost(Post)` — Count total likes on a post
- `deleteByUserAndPost(User, Post)` — Remove a like

#### `CommentRepository.java`
- `findByPostOrderByCreatedAtDesc(Post, Pageable)` — Get comments on a post (paginated, newest first)
- `countByPost(Post)` — Count total comments on a post

#### `FollowRepository.java`
- `existsByFollowerAndFollowing(User, User)` — Check if follow relationship exists
- `findByFollower(User)` — Get all users someone follows
- `findByFollowing(User)` — Get all followers of a user
- `countByFollower(User)` — Count how many users someone follows
- `countByFollowing(User)` — Count followers of a user
- `deleteByFollowerAndFollowing(User, User)` — Unfollow

---

### 5. DTOs (`dto/`)

#### `RegisterRequest.java`
- Fields: username (3-30 chars), email (valid format), password (min 6 chars), fullName (max 100 chars)
- Includes `@NotBlank` and `@Size` validation annotations

#### `LoginRequest.java`
- Fields: username, password
- Both fields required (`@NotBlank`)

#### `AuthResponse.java`
- Fields: token (JWT string), user (UserDTO)
- Returned by both register and login endpoints

#### `UserDTO.java`
- Fields: id, username, email, fullName, bio, avatarUrl, postCount, followerCount, followingCount, isFollowing, createdAt
- **No password field** — safe for API responses
- Includes `fromUser(User)` static factory method

#### `PostDTO.java`
- Fields: id, imageUrl, caption, user (UserDTO), likeCount, commentCount, likedByCurrentUser, createdAt
- Used for post API responses with aggregated data

---

### 6. Security & Configuration (`config/`)

#### `SecurityConfig.java`
- Disables CSRF (stateless API)
- Enables CORS (from CorsConfig)
- Sets session management to STATELESS (no server-side sessions)
- Permits: `/api/auth/**` and `/api/health` without authentication
- Requires: Bearer token for all other endpoints
- Registers `JwtAuthenticationFilter` before Spring's default filter
- Configures `DaoAuthenticationProvider` with BCrypt password encoder

#### `JwtUtil.java`
- `generateToken(String username)` — Creates JWT with subject, issued-at, and expiration
- `extractUsername(String token)` — Parses username from token
- `isTokenValid(String token, String username)` — Validates token signature and expiry
- Uses HMAC-SHA512 signing algorithm via `io.jsonwebtoken.security.Keys`

#### `JwtAuthenticationFilter.java`
- Extends `OncePerRequestFilter` — runs once per HTTP request
- Extracts JWT from `Authorization: Bearer <token>` header
- Validates token and sets `SecurityContext` with authenticated user
- Skips silently if no token or invalid token (returns 401 via Spring Security)

#### `CorsConfig.java`
- Allows origins: `http://localhost:5173` (Vite) and `http://localhost:3000`
- Allows methods: GET, POST, PUT, DELETE, OPTIONS
- Allows all headers, credentials enabled
- Max age: 1 hour (3600 seconds)

#### `CloudinaryConfig.java`
- Creates `Cloudinary` bean from `application.yml` properties
- Configured with cloud name, API key, API secret
- Secure mode enabled (HTTPS URLs)

---

### 7. Services (`service/`)

#### `UserService.java`
- Implements `UserDetailsService` for Spring Security
- `loadUserByUsername(String)` — Required by Spring Security for authentication
- `findByUsername(String)` — Find user or throw exception
- `findById(Long)` — Find user by ID
- `existsByUsername/existsByEmail` — Check existence
- `save(User)` — Persist user to database
- `searchUsers(String)` — Search users by name/username

#### `AuthService.java`
- `register(RegisterRequest)` — Validates uniqueness, BCrypt-encodes password, saves user, returns JWT
- `login(LoginRequest)` — Authenticates via `AuthenticationManager`, returns JWT
- Converts username to lowercase and trims whitespace on registration

#### `CloudinaryService.java`
- `uploadImage(MultipartFile, String folder)` — Uploads image to Cloudinary with auto-resize (max 1080x1080)
- `deleteImage(String publicId)` — Deletes image from Cloudinary
- Images stored under `instagram-clone/{folder}` path

---

### 8. Controllers (`controller/`)

#### `AuthController.java`
- `POST /api/auth/register` — Registers new user, returns 201 with JWT token and user data
- `POST /api/auth/login` — Authenticates user, returns 200 with JWT token and user data
- Both endpoints are **public** (no authentication required)

#### `UserController.java`
- `GET /api/users/me` — Returns current authenticated user's profile with post/follower/following counts (🔒 protected)
- `GET /api/health` — Returns API status, service name, and version (public)

---

### 9. Exception Handling (`exception/`)

#### `GlobalExceptionHandler.java`
- Handles `MethodArgumentNotValidException` — Returns 400 with field-level validation errors
- Handles `BadCredentialsException` — Returns 401 "Invalid username or password"
- Handles `UsernameNotFoundException` — Returns 404
- Handles `RuntimeException` — Returns 400 with error message
- Handles generic `Exception` — Returns 500 "An unexpected error occurred"
- All responses follow a consistent JSON format: `{timestamp, status, error, message}`

---

## 🗄️ Database Tables Created

The following 5 tables were auto-created on **Neon.tech PostgreSQL** via Hibernate `ddl-auto: update`:

| Table | Columns | Constraints |
|-------|---------|-------------|
| `users` | id, username, email, password, full_name, bio, avatar_url, created_at, updated_at | PK(id), UNIQUE(username), UNIQUE(email) |
| `posts` | id, image_url, caption, user_id, created_at, updated_at | PK(id), FK(user_id → users) |
| `likes` | id, user_id, post_id, created_at | PK(id), FK(user_id → users), FK(post_id → posts), UNIQUE(user_id, post_id) |
| `comments` | id, text, user_id, post_id, created_at | PK(id), FK(user_id → users), FK(post_id → posts) |
| `follows` | id, follower_id, following_id, created_at | PK(id), FK(follower_id → users), FK(following_id → users), UNIQUE(follower_id, following_id) |

---

## 🧪 API Endpoints Tested

### ✅ Health Check
```
GET http://localhost:8080/api/health

Response (200):
{
  "service": "Instagram Clone API",
  "version": "1.0.0",
  "status": "UP"
}
```

### ✅ User Registration
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

Body:
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "fullName": "Test User"
}

Response (201):
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "fullName": "Test User",
    "postCount": 0,
    "followerCount": 0,
    "followingCount": 0
  }
}
```

### ✅ User Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

Body:
{
  "username": "testuser",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "user": { ... }
}
```

### ✅ Get Current User (Protected)
```
GET http://localhost:8080/api/users/me
Authorization: Bearer eyJhbGciOiJIUzUxMiJ9...

Response (200):
{
  "id": 1,
  "username": "testuser",
  "email": "test@example.com",
  "fullName": "Test User",
  "postCount": 0,
  "followerCount": 0,
  "followingCount": 0
}
```

---

## 🚀 How to Run

1. Open terminal in `d:\Instagram clone\backend\`
2. Run: `mvn spring-boot:run`
3. Server starts at: `http://localhost:8080`
4. Test health: Open `http://localhost:8080/api/health` in browser

---

## 📋 What's Next — Phase 2 (Authentication Frontend)

- Create React + Vite frontend project
- Build Login and Register pages
- Configure Axios with JWT interceptor
- Create protected route wrapper
- Connect frontend to backend APIs

---

*Document generated: April 25, 2026*
