# Travel App - API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.travelapp.com/api
```

## Headers
All requests should include:
```
Content-Type: application/json
Authorization: Bearer {JWT_TOKEN}  # For protected routes
```

---

## Authentication API

### 1. Register
```
POST /auth/register

Request:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### 2. Login
```
POST /auth/login

Request:
{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "profilePicture": "url_to_image"
  }
}
```

### 3. Get Profile
```
GET /auth/profile
Authorization: Required

Response (200):
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "bio": "Travel enthusiast",
    "location": "New York",
    "following": [
      { "_id": "...", "firstName": "Jane", ... }
    ],
    "followers": [
      { "_id": "...", "firstName": "Mike", ... }
    ],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### 4. Update Profile
```
PUT /auth/profile
Authorization: Required

Request:
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Adventure seeker",
  "location": "Los Angeles",
  "dateOfBirth": "1995-05-20",
  "phone": "+1234567890"
}

Response (200):
{
  "success": true,
  "message": "Profile updated",
  "user": { ... }
}
```

### 5. Follow User
```
POST /auth/follow/:userId
Authorization: Required

Response (200):
{
  "success": true,
  "message": "User followed successfully"
}
```

---

## Hotel API

### 1. Search Hotels
```
GET /hotels/search?city=Bali&minPrice=2000&maxPrice=10000&rating=4

Query Parameters:
- city (string): Destination city
- checkInDate (date): YYYY-MM-DD
- checkOutDate (date): YYYY-MM-DD
- guests (number): Number of guests
- minPrice (number): Minimum price
- maxPrice (number): Maximum price
- rating (number): Minimum rating

Response (200):
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Paradise Hotel",
      "rating": 4.5,
      "reviewCount": 234,
      "location": {
        "city": "Bali",
        "state": "Bali",
        "country": "Indonesia"
      },
      "pricePerNight": 5000,
      "amenities": ["WiFi", "Pool", "Gym"],
      "images": ["url1", "url2"],
      "featured": true
    }
  ]
}
```

### 2. Get Hotel Details
```
GET /hotels/:id

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Paradise Hotel",
    "description": "Luxury beachfront hotel...",
    "rating": 4.5,
    "reviewCount": 234,
    "location": {
      "street": "Jalan Beachfront",
      "city": "Bali",
      "state": "Bali",
      "country": "Indonesia",
      "latitude": -8.6500,
      "longitude": 115.2167
    },
    "amenities": ["WiFi", "Pool", "Gym", "Restaurant"],
    "images": ["url1", "url2", "url3"],
    "pricePerNight": 5000,
    "rooms": [
      {
        "roomType": "Deluxe",
        "capacity": 2,
        "price": 5000,
        "available": 3,
        "amenities": ["AC", "Mini Bar"]
      },
      {
        "roomType": "Suite",
        "capacity": 4,
        "price": 8000,
        "available": 1,
        "amenities": ["AC", "Mini Bar", "Jacuzzi"]
      }
    ],
    "policies": {
      "petFriendly": true,
      "smokingAllowed": false,
      "nightAuditAvailable": true
    },
    "reviews": [
      {
        "_id": "...",
        "user": { "_id": "...", "firstName": "John" },
        "rating": 5,
        "title": "Amazing stay!",
        "content": "Best hotel ever..."
      }
    ]
  }
}
```

### 3. Get Featured Hotels
```
GET /hotels/featured

Response (200):
{
  "success": true,
  "data": [ ... array of featured hotels ... ]
}
```

### 4. Get Hotels by Location
```
GET /hotels/location/Bali

Response (200):
{
  "success": true,
  "count": 12,
  "data": [ ... array of hotels ... ]
}
```

---

## Booking API

### 1. Create Booking
```
POST /bookings
Authorization: Required

Request:
{
  "bookingType": "hotel",
  "hotelBooking": {
    "hotelId": "507f1f77bcf86cd799439011",
    "checkInDate": "2024-03-15",
    "checkOutDate": "2024-03-20",
    "guests": 2,
    "rooms": 1,
    "roomType": "Deluxe"
  },
  "paymentMethod": "credit_card"
}

Response (201):
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "bookingReference": "BK20240001ABC",
    "user": "507f1f77bcf86cd799439012",
    "bookingType": "hotel",
    "hotelBooking": { ... },
    "pricing": {
      "basePrice": 25000,
      "taxes": 2500,
      "discount": 0,
      "totalPrice": 27500,
      "currency": "INR"
    },
    "status": "pending",
    "paymentStatus": "unpaid",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### 2. Get User Bookings
```
GET /bookings
Authorization: Required

Response (200):
{
  "success": true,
  "data": [ ... array of user bookings ... ]
}
```

### 3. Cancel Booking
```
PUT /bookings/:id/cancel
Authorization: Required

Request:
{
  "reason": "Flight cancelled"
}

Response (200):
{
  "success": true,
  "message": "Booking cancelled",
  "refundAmount": 24750
}
```

---

## Social/Post API

### 1. Create Post
```
POST /posts
Authorization: Required

Request:
{
  "content": "Amazing experience in Bali! #adventure #travel",
  "images": ["url1", "url2"],
  "tags": ["adventure", "travel"],
  "destination": "507f1f77bcf86cd799439011",
  "visibility": "public"
}

Response (201):
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "author": {
      "_id": "507f1f77bcf86cd799439012",
      "firstName": "John",
      "lastName": "Doe",
      "profilePicture": "url"
    },
    "content": "Amazing experience in Bali!",
    "images": ["url1", "url2"],
    "tags": ["adventure"],
    "likes": [],
    "comments": [],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### 2. Get Feed Posts
```
GET /posts/feed?page=1&limit=10
Authorization: Required

Response (200):
{
  "success": true,
  "data": [ ... array of posts ... ],
  "pagination": {
    "total": 45,
    "page": 1,
    "pages": 5
  }
}
```

### 3. Get Explore Posts
```
GET /posts/explore?page=1&limit=12

Response (200):
{
  "success": true,
  "data": [ ... trending public posts ... ],
  "pagination": { ... }
}
```

### 4. Like Post
```
POST /posts/:postId/like
Authorization: Required

Response (200):
{
  "success": true,
  "message": "Post liked",
  "likesCount": 45
}
```

### 5. Add Comment
```
POST /posts/:postId/comment
Authorization: Required

Request:
{
  "content": "This looks amazing!"
}

Response (200):
{
  "success": true,
  "message": "Comment added",
  "comments": [ ... ]
}
```

---

## Error Responses

### 400 Bad Request
```
{
  "success": false,
  "message": "Email and password required"
}
```

### 401 Unauthorized
```
{
  "success": false,
  "message": "Invalid token"
}
```

### 403 Forbidden
```
{
  "success": false,
  "message": "Admin access required"
}
```

### 404 Not Found
```
{
  "success": false,
  "message": "Hotel not found"
}
```

### 500 Server Error
```
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Rate Limiting
- All endpoints: 100 requests/minute per IP
- Auth endpoints: 5 requests/minute per IP (login/register)
- Public search endpoints: 1000 requests/minute

---

## Pagination
For endpoints returning lists, use:
```
?page=1&limit=10
```

Returns:
```
{
  "data": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "pages": 10
  }
}
```

---

## Socket.io Events (Real-time)

### Chat
```javascript
// Client sends message
socket.emit('send_message', {
  recipient: 'userId',
  content: 'Hello!'
})

// Server broadcasts
socket.on('receive_message', (message) => {
  // { sender, recipient, content, timestamp }
})
```

### Notifications
```javascript
// Booking confirmed
socket.on('booking_confirmed', (booking) => { ... })

// Post liked
socket.on('post_liked', (post) => { ... })

// New follower
socket.on('new_follower', (user) => { ... })
```

---

**Last Updated**: January 2024
