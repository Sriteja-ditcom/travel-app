# MERN Travel App - Architecture & Design

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Web Browser (Client)                      │
└───────────────────┬─────────────────────────────────────────┘
                    │ HTTP/WebSocket
┌───────────────────▼─────────────────────────────────────────┐
│                   React Frontend                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Redux Store (auth, hotels, posts, booking)         │  │
│  │  ├─ Auth Slice (user, token, isAuthenticated)       │  │
│  │  ├─ Hotel Slice (hotels, filters, pagination)       │  │
│  │  ├─ Post Slice (posts, likes, comments)             │  │
│  │  └─ Booking Slice (cart, checkout steps)            │  │
│  └──────────────────────────────────────────────────────┘  │
│  Axios API Client (with JWT interceptor)                   │
│  Socket.io Client (real-time)                              │
└───────────────────┬─────────────────────────────────────────┘
                    │ REST API / WebSocket
┌───────────────────▼─────────────────────────────────────────┐
│            Express.js Backend Server                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes Layer                                         │  │
│  │  ├─ /auth         → Auth operations                 │  │
│  │  ├─ /hotels       → Hotel CRUD                      │  │
│  │  ├─ /flights      → Flight search & booking         │  │
│  │  ├─ /buses        → Bus search & booking            │  │
│  │  ├─ /bookings     → Booking management              │  │
│  │  ├─ /posts        → Social feed & posts             │  │
│  │  └─ /chat         → Messaging                       │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers                                          │  │
│  │  ├─ authController.js                               │  │
│  │  ├─ hotelController.js                              │  │
│  │  ├─ postController.js                               │  │
│  │  └─ bookingController.js                            │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Middleware                                           │  │
│  │  ├─ JWT Verification (verifyToken)                  │  │
│  │  ├─ Role-based Access (isAdmin)                     │  │
│  │  ├─ Error Handling                                  │  │
│  │  └─ CORS, Body Parser                              │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Services (Business Logic)                           │  │
│  │  ├─ hotelService.js                                 │  │
│  │  ├─ bookingService.js                               │  │
│  │  └─ paymentService.js (future)                      │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────┬─────────────────────────────────────────┘
                    │ Database Queries (Mongoose)
┌───────────────────▼─────────────────────────────────────────┐
│                  MongoDB Database                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Collections                                          │  │
│  │  ├─ users                                            │  │
│  │  ├─ hotels                                           │  │
│  │  ├─ flights                                          │  │
│  │  ├─ buses                                            │  │
│  │  ├─ bookings                                         │  │
│  │  ├─ posts                                            │  │
│  │  ├─ reviews                                          │  │
│  │  ├─ trips                                            │  │
│  │  ├─ chatmessages                                     │  │
│  │  ├─ destinations                                     │  │
│  │  └─ (with indexes for performance)                  │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Directory Structure Hierarchy

```
travel-app/
├── frontend/                          # React + Vite
│   ├── src/
│   │   ├── main.jsx                   # Entry point
│   │   ├── App.jsx                    # Main component with routing
│   │   ├── index.css                  # Global styles
│   │   │
│   │   ├── pages/                     # Route-based pages
│   │   │   ├── HomePage.jsx           # Landing page with search
│   │   │   ├── HotelSearchPage.jsx    # Hotel search results
│   │   │   ├── HotelDetailsPage.jsx   # Hotel details & booking
│   │   │   ├── SocialFeedPage.jsx     # Social feed/posts
│   │   │   ├── CheckoutPage.jsx       # Checkout flow
│   │   │   ├── DashboardPage.jsx      # User dashboard
│   │   │   ├── LoginPage.jsx          # Auth login
│   │   │   └── RegisterPage.jsx       # Auth register
│   │   │
│   │   ├── components/                # Reusable UI components
│   │   │   ├── Header.jsx             # Navigation header
│   │   │   ├── Footer.jsx             # Footer
│   │   │   ├── HotelCard.jsx          # Hotel listing card
│   │   │   ├── PostCard.jsx           # Social post card
│   │   │   ├── Button.jsx             # Generic button
│   │   │   └── Modal.jsx              # Generic modal
│   │   │
│   │   ├── store/                     # Redux state management
│   │   │   ├── index.js               # Store configuration
│   │   │   └── slices/                # Redux slices
│   │   │       ├── authSlice.js       # Auth state
│   │   │       ├── hotelSlice.js      # Hotel state
│   │   │       ├── postSlice.js       # Post state
│   │   │       └── bookingSlice.js    # Booking state
│   │   │
│   │   ├── services/                  # API & external services
│   │   │   └── api/
│   │   │       └── apiClient.js       # Axios instance + endpoints
│   │   │
│   │   ├── hooks/                     # Custom React hooks
│   │   │   ├── useAuth.js             # Auth hook
│   │   │   └── useFetch.js            # Data fetching hook
│   │   │
│   │   ├── utils/                     # Utility functions
│   │   │   ├── constants.js           # App constants
│   │   │   ├── helpers.js             # Helper functions
│   │   │   └── validators.js          # Form validators
│   │   │
│   │   └── features/                  # Feature modules (optional)
│   │       ├── auth/
│   │       ├── hotels/
│   │       └── posts/
│   │
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS config
│   ├── postcss.config.js              # PostCSS config
│   ├── package.json
│   ├── index.html
│   └── .env.example
│
├── backend/                           # Node.js + Express
│   ├── src/
│   │   ├── index.js                   # Entry point
│   │   │
│   │   ├── config/                    # Configuration
│   │   │   ├── index.js               # Config loader
│   │   │   └── db.js                  # MongoDB connection
│   │   │
│   │   ├── models/                    # Mongoose schemas
│   │   │   ├── User.js
│   │   │   ├── Hotel.js
│   │   │   ├── Flight.js
│   │   │   ├── Bus.js
│   │   │   ├── Booking.js
│   │   │   ├── Review.js
│   │   │   ├── Post.js
│   │   │   ├── Trip.js
│   │   │   ├── ChatMessage.js
│   │   │   └── Destination.js
│   │   │
│   │   ├── controllers/                # Business logic handlers
│   │   │   ├── authController.js       # Auth logic
│   │   │   ├── hotelController.js      # Hotel operations
│   │   │   ├── flightController.js     # Flight operations
│   │   │   ├── busController.js        # Bus operations
│   │   │   ├── bookingController.js    # Booking logic
│   │   │   ├── postController.js       # Social post logic
│   │   │   ├── reviewController.js     # Review logic
│   │   │   └── chatController.js       # Chat logic
│   │   │
│   │   ├── routes/                     # API route definitions
│   │   │   ├── authRoutes.js
│   │   │   ├── hotelRoutes.js
│   │   │   ├── flightRoutes.js
│   │   │   ├── busRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── postRoutes.js
│   │   │   ├── reviewRoutes.js
│   │   │   └── chatRoutes.js
│   │   │
│   │   ├── middleware/                 # Custom middleware
│   │   │   ├── auth.js                 # JWT verification
│   │   │   ├── errorHandler.js         # Error handling
│   │   │   ├── validation.js           # Input validation
│   │   │   └── logger.js               # Request logging
│   │   │
│   │   ├── services/                   # Reusable business logic
│   │   │   ├── authService.js
│   │   │   ├── hotelService.js
│   │   │   ├── bookingService.js
│   │   │   ├── emailService.js
│   │   │   └── paymentService.js
│   │   │
│   │   ├── utils/                      # Helper functions
│   │   │   ├── helpers.js              # Password hashing, etc
│   │   │   ├── validators.js           # Input validators
│   │   │   └── constants.js            # App constants
│   │   │
│   │   └── scripts/                    # One-off scripts
│   │       └── seedData.js             # Database seeding
│   │
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── SETUP_GUIDE.md                    # Comprehensive setup guide
├── API_DOCUMENTATION.md              # API endpoint docs
├── ARCHITECTURE.md                   # This file
└── README.md                         # Project overview
```

---

## 🔄 Data Flow Examples

### Hotel Search Flow
```
1. User enters search params (city, dates) on HomePage
2. Frontend dispatches action: setFilters({city, dates})
3. Redux updates hotelSlice state
4. User clicks "Search"
5. HotelSearchPage loads
6. Component calls: hotelAPI.getHotelsByLocation(city)
7. Axios sends: GET /api/hotels/location/Bali
8. Backend hotelController.getHotelsByLocation:
   - Queries MongoDB: Hotel.find({city})
   - Returns filtered results
9. Frontend receives data
10. Redux dispatches: setHotels(data)
11. Component re-renders with hotel cards
```

### Booking Creation Flow
```
1. User on HotelDetailsPage selects room & dates
2. Clicks "Book Now"
3. CheckoutPage loads with booking data
4. User reviews booking details
5. Clicks "Confirm Payment"
6. Frontend calls: bookingAPI.createBooking(bookingData)
7. Axios sends: POST /api/bookings
   Headers: { Authorization: Bearer token }
8. Backend middleware verifies JWT token
9. bookingController.createBooking:
   - Generates bookingReference
   - Creates Booking document
   - Updates Hotel room availability
   - Returns confirmation
10. Frontend receives confirmation
11. Redux dispatches: clearCart()
12. Shows confirmation page with booking reference
13. WebSocket event emitted for real-time update
```

### Social Post Creation Flow
```
1. User on SocialFeedPage clicks "Create Post"
2. Opens post modal with form
3. Fills content, selects images, adds tags
4. Clicks "Post"
5. Frontend calls: postAPI.createPost(postData)
6. Axios sends: POST /api/posts
   Body: { content, images, tags, destination, visibility }
7. Backend postController.createPost:
   - Validates content
   - Creates Post document with author ID
   - Populates author details
   - Returns post
8. Frontend receives post
9. Redux dispatches: addPost(post)
10. New post appears at top of feed
11. WebSocket broadcasts to followers: new_post event
12. Followers see new post in real-time
```

---

## 🔐 Security Architecture

### Authentication & Authorization
```
┌─────────────────┐
│  User Login     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│ Backend verifyPassword()    │
│ Use bcrypt.compare()        │
└────────┬────────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Generate JWT Token       │
│ Claims: userId, role     │
│ Expires: 7 days          │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Send Token to Frontend   │
│ Store in localStorage    │
└──────────────────────────┘


Protected Routes:
┌───────────────────┐
│ API Request       │
│ +Authorization    │
│  Header w/ token  │
└────────┬──────────┘
         │
         ▼
┌──────────────────────────┐
│ Backend verifyToken()    │
│ - Extract token          │
│ - Verify signature       │
│ - Check expiration       │
└────────┬─────────────────┘
         │ Valid
         ▼
┌──────────────────────────┐
│ Proceed to handler       │
│ req.user = decoded info  │
└──────────────────────────┘
```

### Password Security
```javascript
// Registration
password → bcrypt.hash() → hashedPassword (stored in DB)

// Login
incomingPassword → bcrypt.compare(incomingPassword, storedHash)
→ boolean (match or not)
```

### Token Security
```javascript
// JWT contains:
{
  userId: "507f1...",
  role: "user",
  iat: 1704000000,        // issued at
  exp: 1710700000         // expires at
}

// Signature prevents tampering
// Secret key never exposed to client
```

---

## 📈 Scalability Roadmap

### Current (MVP)
- ✅ Monolithic Express server
- ✅ Single MongoDB instance
- ✅ In-memory session storage
- ✅ REST API
- ✅ Real-time with Socket.io

### Phase 2 (Growth)
- [ ] Database replication
- [ ] Redis caching layer
- [ ] CDN for static assets
- [ ] API rate limiting
- [ ] Database indexing optimization
- [ ] Load balancing

### Phase 3 (Scale)
```
Microservices Architecture:

┌──────────────────┐
│   API Gateway    │        Routes requests to services
└────────────────┬─┘
                 │
    ┌────────────┼────────────┐
    │            │            │
    ▼            ▼            ▼
┌────────┐ ┌────────┐ ┌────────┐
│  Auth  │ │ Hotels │ │ Posts  │
│Service │ │Service │ │Service │
└───┬────┘ └───┬────┘ └───┬────┘
    │          │          │
    └──────────┼──────────┘
               │
        ┌──────▼──────┐
        │  Shared DB  │
        │  (MongoDB)  │
        └─────────────┘
        │
    ┌───▼────┐
    │ Redis  │ Cache
    └────────┘
```

---

## 🔧 Development Workflow

### Git Strategy
```
main (production)
  ↑
  ├─ release/* (staging)
  │   ↑
  │   └─ feature/* (development)
  │       ├── feature/auth
  │       ├── feature/hotels
  │       ├── feature/social
  │       └── bugfix/xyz
  │
develop (staging environment)
```

### Code Review Checklist
```
- [ ] Code follows conventions
- [ ] Tests pass
- [ ] No console logs
- [ ] Error handling present
- [ ] Security vulnerabilities checked
- [ ] Database queries optimized
- [ ] Accessibility considered
- [ ] Performance impact assessed
```

---

## 🧪 Testing Strategy

```
Unit Tests
  ├─ Controllers
  ├─ Models
  ├─ Utilities
  └─ Hooks

Integration Tests
  ├─ API endpoints
  ├─ Database operations
  └─ Redux store

E2E Tests (Cypress/Selenium)
  ├─ User flows
  ├─ Booking process
  └─ Social features
```

---

## 📝 Design Patterns Used

1. **MVC Pattern**: Models, Controllers, Routes
2. **Middleware Pattern**: Auth, Error handling
3. **Redux Pattern**: Centralized state management
4. **Service Layer**: Reusable business logic
5. **Factory Pattern**: API client instantiation
6. **Singleton Pattern**: Database connection

---

**Architecture Version**: 1.0
**Last Updated**: January 2024
