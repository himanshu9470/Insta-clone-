# 📸 Instagram Clone - Full Stack Social Media App

[![Live Demo](https://img.shields.io/badge/Live-Demo-green)](https://your-frontend-url.vercel.app)
[![API Docs](https://img.shields.io/badge/API-Swagger-blue)](https://your-backend-url.onrender.com/swagger-ui.html)
[![Java](https://img.shields.io/badge/Java-17-red)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.4-brightgreen)](https://spring.io/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

A **production-ready** Instagram clone with authentication, post creation, feed, likes, comments, follow system, and search functionality.

## ✨ Live Demo

- **Frontend**: [https://your-app.vercel.app](https://your-app.vercel.app)
- **Backend API**: [https://your-app.onrender.com](https://your-app.onrender.com)
- **API Documentation**: [https://your-app.onrender.com/swagger-ui.html](https://your-app.onrender.com/swagger-ui.html)

## 🚀 Features

### Core Features
- ✅ **Authentication** - Register/Login with JWT tokens
- ✅ **User Profiles** - Custom avatars, bios, and stats
- ✅ **Post Creation** - Upload images with captions
- ✅ **News Feed** - Infinite scroll with posts from followed users
- ✅ **Likes System** - Like/unlike posts with animations
- ✅ **Comments** - Real-time commenting on posts
- ✅ **Follow System** - Follow/unfollow users
- ✅ **Search** - Find users by name or username
- ✅ **User Suggestions** - Discover new people to follow

### Technical Highlights
- 🔒 **Secure** - JWT authentication, password encryption (BCrypt)
- 📱 **Responsive** - Works on desktop, tablet, and mobile
- 🚀 **Performant** - Pagination, lazy loading, optimized queries
- 🎨 **Modern UI** - Dark theme, Instagram gradients, smooth animations
- ☁️ **Cloud Storage** - Images stored on Cloudinary CDN

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Backend language |
| Spring Boot | 3.4.4 | Web framework |
| Spring Security | 6.x | Authentication |
| Spring Data JPA | 3.x | Database ORM |
| PostgreSQL | 16 | Database |
| JWT | 0.12.5 | Token-based auth |
| Cloudinary | 1.36.0 | Image storage |
| Maven | 3.9.10 | Build tool |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI framework |
| Vite | 5.4.11 | Build tool |
| React Router DOM | 6.22.0 | Routing |
| Axios | 1.6.7 | API calls |
| date-fns | 3.3.1 | Date formatting |

## 📁 Project Structure

```
instagram-clone/
├── backend/
│   ├── src/main/java/com/instagramclone/
│   │   ├── config/         # Security, JWT, CORS, Cloudinary
│   │   ├── controller/     # REST endpoints
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Database operations
│   │   ├── model/          # JPA entities
│   │   ├── dto/            # Data transfer objects
│   │   └── exception/      # Global error handling
│   └── src/main/resources/
│       └── application.yml  # Configuration
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── contexts/       # React context (auth)
│   │   ├── services/       # API integration
│   │   └── styles/         # CSS modules
│   └── public/             # Static assets
└── README.md
```

## 🏃‍♂️ Local Development Setup

### Prerequisites
- Java 17 or higher
- Node.js 18+ and npm
- PostgreSQL (or use Neon.tech free tier)
- Cloudinary account (free)

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/instagram-clone.git
cd instagram-clone/backend
```

2. **Configure database** (Create PostgreSQL database)
```sql
CREATE DATABASE instagram_clone;
```

3. **Configure application.yml**
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/instagram_clone
    username: your_username
    password: your_password
  jpa:
    hibernate:
      ddl-auto: update

jwt:
  secret: your_jwt_secret_key_at_least_64_characters

cloudinary:
  cloud-name: your_cloud_name
  api-key: your_api_key
  api-secret: your_api_secret
```

4. **Run the backend**
```bash
./mvnw spring-boot:run
```

Backend runs at: `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment** (Create `.env` file)
```env
VITE_API_URL=http://localhost:8080
```

4. **Run the frontend**
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/users/me` | Get current user | JWT |
| GET | `/api/users/{username}` | Get user profile | JWT |
| PUT | `/api/users/profile` | Update profile | JWT |
| POST | `/api/users/avatar` | Upload avatar | JWT |
| POST | `/api/posts` | Create post | JWT |
| GET | `/api/posts/feed` | Get feed | JWT |
| POST | `/api/posts/{id}/like` | Like post | JWT |
| DELETE | `/api/posts/{id}/like` | Unlike post | JWT |
| POST | `/api/posts/{id}/comments` | Add comment | JWT |
| POST | `/api/users/{id}/follow` | Follow user | JWT |
| DELETE | `/api/users/{id}/follow` | Unfollow user | JWT |
| GET | `/api/users/search` | Search users | JWT |

## 🚢 Deployment

### Backend (Render.com)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect repository
4. Add environment variables
5. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project on Vercel
3. Add environment variable `VITE_API_URL`
4. Deploy

## 🧪 Testing

### Test API with cURL
```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"123456","fullName":"Test User"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"123456"}'

# Get feed (use token from login response)
curl -X GET http://localhost:8080/api/posts/feed \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📸 Screenshots

| Login | Feed | Profile |
|-------|------|---------|
| ![Login](screenshots/login.png) | ![Feed](screenshots/feed.png) | ![Profile](screenshots/profile.png) |

## 🎯 Future Enhancements

- [ ] Real-time notifications with WebSockets
- [ ] Direct messaging
- [ ] Stories feature
- [ ] Video posts
- [ ] Hashtags and explore page
- [ ] Edit/delete posts
- [ ] Save/bookmark posts
- [ ] Dark/light theme toggle

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - your.email@example.com

Project Link: [https://github.com/yourusername/instagram-clone](https://github.com/yourusername/instagram-clone)

## 🙏 Acknowledgments

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://reactjs.org/)
- [Cloudinary](https://cloudinary.com/) for image hosting
- [Render](https://render.com/) for backend hosting
- [Vercel](https://vercel.com/) for frontend hosting

---
⭐ Star this repo if you found it helpful!
