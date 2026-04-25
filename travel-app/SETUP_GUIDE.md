# MERN Travel Application - Complete Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- MongoDB 6+ (local or Atlas)
- npm or yarn

---

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel-app
JWT_SECRET=your_super_secret_jwt_key_change_in_prod
JWT_EXPIRE=7d
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
FRONTEND_URL=http://localhost:5173
```

### 3. Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

### 4. Run Backend Server
```bash
npm run dev
```
Server runs on `http://localhost:5000`

---

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_ENV=development
```

### 3. Start Development Server
```bash
npm run dev
```
App runs on `http://localhost:5173`

---

## 📁 Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── index.js              # Main Express app
│   ├── config/
│   │   ├── index.js          # Configuration loader
│   │   └── db.js             # MongoDB connection
│   ├── models/               # Mongoose schemas
│   │   ├── User.js
│   │   ├── Hotel.js
│   │   ├── Flight.js
│   │   ├── Bus.js
│   │   ├── Booking.js
│   │   ├── Review.js
│   │   ├── Post.js
│   │   ├── Trip.js
│   │   ├── ChatMessage.js
│   │   ├── Destination.js
│   │   └── ...
│   ├── controllers/          # Business logic
│   │   ├── authController.js
│   │   ├── hotelController.js
│   │   ├── postController.js
│   │   └── ...
│   ├── routes/               # API routes
│   │   ├── authRoutes.js
│   │   ├── hotelRoutes.js
│   │   ├── postRoutes.js
│   │   └── ...
│   ├── middleware/           # Custom middleware
│   │   ├── auth.js           # JWT verification
│   │   ├── errorHandler.js   # Error handling
│   │   └── ...
│   ├── services/             # Business logic (reusable)
│   └── utils/                # Helper functions
├── package.json
├── .env.example
└── .gitignore
```

### Frontend Structure
```
frontend/
├── src/
│   ├── main.jsx              # Entry point
│   ├── App.jsx               # Main app component
│   ├── index.css             # Tailwind imports
│   ├── pages/                # Route pages
│   │   ├── HomePage.jsx
│   │   ├── HotelSearchPage.jsx
│   │   ├── HotelDetailsPage.jsx
│   │   ├── SocialFeedPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── components/           # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── HotelCard.jsx
│   │   ├── PostCard.jsx
│   │   └── ...
│   ├── store/                # Redux setup
│   │   ├── index.js
│   │   ├── slices/
│   │   │   ├── authSlice.js
│   │   │   ├── hotelSlice.js
│   │   │   ├── postSlice.js
│   │   │   ├── bookingSlice.js
│   │   │   └── ...
│   │   └── ...
│   ├── services/
│   │   ├── api/
│   │   │   └── apiClient.js  # Axios instance + API calls
│   │   └── ...
│   ├── hooks/                # Custom React hooks
│   ├── utils/                # Utility functions
│   └── features/             # Feature modules (optional)
├── vite.config.js
├── tailwind.config.js
├── package.json
└── .env.example
```

---

## 🔗 API Endpoints

### Auth Endpoints
```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/profile         - Get user profile [PROTECTED]
PUT    /api/auth/profile         - Update profile [PROTECTED]
POST   /api/auth/follow/:userId  - Follow user [PROTECTED]
POST   /api/auth/unfollow/:userId - Unfollow user [PROTECTED]
```

### Hotel Endpoints
```
GET    /api/hotels/search           - Search hotels (query params)
GET    /api/hotels/featured         - Get featured hotels
GET    /api/hotels/location/:city   - Get hotels by city
GET    /api/hotels/:id              - Get hotel details
POST   /api/hotels                  - Create hotel [ADMIN]
PUT    /api/hotels/:id              - Update hotel [ADMIN]
DELETE /api/hotels/:id              - Delete hotel [ADMIN]
```

### Flight Endpoints
```
GET    /api/flights/search        - Search flights
GET    /api/flights/:id           - Flight details
POST   /api/bookings/flights      - Book flight [PROTECTED]
```

### Bus Endpoints
```
GET    /api/buses/search          - Search buses
GET    /api/buses/:id             - Bus details
POST   /api/bookings/buses        - Book bus [PROTECTED]
```

### Booking Endpoints
```
GET    /api/bookings              - Get user bookings [PROTECTED]
POST   /api/bookings              - Create booking [PROTECTED]
GET    /api/bookings/:id          - Get booking details [PROTECTED]
PUT    /api/bookings/:id/cancel   - Cancel booking [PROTECTED]
```

### Post/Social Endpoints
```
POST   /api/posts                 - Create post [PROTECTED]
GET    /api/posts/feed            - Get user feed [PROTECTED]
GET    /api/posts/explore         - Get trending posts
GET    /api/posts/user/:userId    - Get user posts
POST   /api/posts/:postId/like    - Like post [PROTECTED]
POST   /api/posts/:postId/unlike  - Unlike post [PROTECTED]
POST   /api/posts/:postId/comment - Add comment [PROTECTED]
DELETE /api/posts/:postId         - Delete post [PROTECTED]
```

### Review Endpoints
```
POST   /api/reviews               - Create review [PROTECTED]
GET    /api/reviews/:targetId     - Get reviews for item
PUT    /api/reviews/:id           - Update review [PROTECTED]
DELETE /api/reviews/:id           - Delete review [PROTECTED]
```

---

## 💾 Database Schema Summary

### User
- firstName, lastName, email, password (hashed)
- profilePicture, bio, location, dateOfBirth
- following[], followers[] (arrays of User IDs)
- role (user/admin)
- timestamps

### Hotel
- name, description, rating, reviewCount
- location (street, city, state, country, coords)
- amenities [], images []
- pricePerNight, rooms []
- reviews []
- featured (boolean)

### Flight
- flightNumber, airline, aircraft
- departure/arrival (airport, code, city, time)
- duration, stops
- seats (economy, premium, business)
- operatingDays []
- amenities []

### Bus
- busNumber, operatorName
- route (from/to with city, code, terminal)
- departureTime, arrivalTime, duration
- busType, totalSeats, availableSeats
- seats [] (with seatNumber, type, price)
- amenities [], ratings

### Booking
- bookingReference (unique)
- user, bookingType (hotel/flight/bus)
- hotelBooking/flightBooking/busBooking (nested data)
- pricing (basePrice, taxes, discount, totalPrice)
- status (pending/confirmed/cancelled/completed)
- paymentStatus (unpaid/paid/refunded)

### Post
- author (User ID)
- content, images [], videos []
- destination, trip (IDs)
- tags []
- likes [], comments []
- shares, visibility (public/friends/private)
- location (lat/lng/name)

### Trip
- title, user, destination
- startDate, endDate, budget, budgetSpent
- travelers [], bookings []
- itinerary []
- visibility

### ChatMessage
- sender, recipient
- content, images []
- isRead, readAt
- timestamps

### Destination
- name, description, images []
- location (lat/lng/address)
- bestSeasons []
- budgetEstimate (budget/midRange/luxury)
- attractions []
- accommodations []
- activities, tags

---

## 🔐 Authentication Flow

### JWT Implementation
1. User registers/logs in
2. Server creates JWT token: `jwt.sign({ userId, role }, secret, { expiresIn: '7d' })`
3. Token sent to client
4. Client stores in `localStorage`
5. All protected requests include: `Authorization: Bearer {token}`
6. Server verifies token with middleware

### Protected Route Middleware
```javascript
verifyToken middleware:
- Extract token from Authorization header
- Verify token signature
- Extract userId and role
- Attach to req.user
```

---

## 📦 Key Dependencies

### Backend
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT auth
- **bcrypt**: Password hashing
- **cors**: Cross-origin requests
- **socket.io**: Real-time communication
- **dotenv**: Environment variables
- **express-validator**: Input validation
- **multer**: File uploads

### Frontend
- **react**: UI library
- **react-router-dom**: Client-side routing
- **@reduxjs/toolkit**: State management
- **axios**: HTTP client
- **tailwindcss**: CSS framework
- **socket.io-client**: Real-time client
- **date-fns**: Date utilities

---

## 🚀 Deployment Checklist

### Backend (Railway/Heroku/Vercel)
- [ ] Update `NODE_ENV=production`
- [ ] Change JWT secret
- [ ] Update MongoDB URI (use Atlas)
- [ ] Enable CORS with production URL
- [ ] Set up environment variables
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Setup logging
- [ ] Database backups

### Frontend (Vercel/Netlify)
- [ ] Update `VITE_API_URL` to production backend
- [ ] Run `npm run build`
- [ ] Test production build locally
- [ ] Setup environment variables
- [ ] Configure custom domain
- [ ] Setup CI/CD

---

## 💡 Scaling Strategy

### Phase 1: MVP (Current)
- Single backend API
- Monolithic frontend
- Single MongoDB instance

### Phase 2: Growth
- Implement Redis caching
- Add rate limiting
- Database indexing optimization
- CDN for static assets
- API versioning

### Phase 3: Large Scale
```
Microservices Architecture:

Auth Service (Node.js + Express)
│
├── Hotel Service
├── Flight Service  
├── Bus Service
├── Booking Service
├── Post/Social Service
├── Chat Service
│
Common:
├── API Gateway
├── Redis Cache
├── Message Queue (RabbitMQ)
├── MongoDB (sharded)
└── File Storage (S3)
```

### Caching Strategy
```javascript
// Redis cache for:
- Hotel search results (TTL: 1 hour)
- User profiles (TTL: 30 mins)
- Hot posts (TTL: 15 mins)
- Flight availability (TTL: 5 mins)
- Session tokens (TTL: 7 days)
```

### Database Optimization
```javascript
// Critical Indexes:
- User: { email: 1 }, { googleId: 1 }
- Hotel: { 'location.city': 1, pricePerNight: 1 }, { rating: -1 }
- Post: { author: 1, createdAt: -1 }, { likes: 1 }
- Booking: { user: 1, status: 1 }, { createdAt: -1 }
```

---

## 🧪 Testing

### Backend Tests
```bash
npm test
```

### Frontend Tests
```bash
npm run test
```

---

## 📱 Frontend Routes

```
/                    - Home (search + trending)
/hotels/search       - Hotel search results
/hotels/:id          - Hotel details
/flights             - Flight search
/buses               - Bus search
/checkout            - Checkout page
/dashboard           - User dashboard
/feed                - Social feed
/profile/:userId     - User profile
/login               - Login page
/register            - Register page
```

---

## 🔄 Real-time Features (Socket.io)

```javascript
// Chat Events
socket.emit('send_message', { recipient, content })
socket.on('receive_message', (message) => { ... })

// Notifications
socket.on('booking_confirmed', (booking) => { ... })
socket.on('post_liked', (post) => { ... })
```

---

## 🎯 Next Features to Add

1. **Payment Gateway Integration** (Stripe/PayPal)
2. **Advanced Search Filters** (amenities, reviews, distance)
3. **Trip Collaboration** (share itineraries)
4. **Notification System** (email/push)
5. **Review System** (detailed reviews with photos)
6. **Wishlist/Favorites** (save destinations)
7. **Recommendation Engine** (based on browsing)
8. **Admin Dashboard** (manage bookings, users, content)
9. **Analytics** (user behavior, trending searches)
10. **Mobile App** (React Native)

---

## 📞 Support & Contributions

For issues, feature requests, or contributions, please open an issue or submit a PR.

---

**Happy Travels! 🌍✈️**
