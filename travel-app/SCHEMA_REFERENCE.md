# Database Schema Reference

## Complete MongoDB Schema Documentation

---

## User Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  firstName: String,                    // Required
  lastName: String,                     // Required
  email: String,                        // Required, Unique
  password: String,                     // Hashed, Not returned by default
  phone: String,
  
  // Profile
  profilePicture: String,               // URL
  bio: String,                          // Max 500 chars
  location: String,                     // City/Country
  dateOfBirth: Date,
  gender: 'Male' | 'Female' | 'Other',
  
  // Social
  following: [ObjectId],                // Array of User IDs
  followers: [ObjectId],                // Array of User IDs
  savedPlaces: [ObjectId],              // Array of Destination IDs
  
  // Authentication
  googleId: String,                     // For OAuth
  isVerified: Boolean,                  // Email verification
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  
  // Admin
  role: 'user' | 'admin',              // Default: 'user'
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.users.createIndex({ email: 1 })          // For login
db.users.createIndex({ googleId: 1 })       // For OAuth
db.users.createIndex({ following: 1 })      // For feed queries
```

---

## Hotel Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  name: String,                         // Required
  description: String,
  rating: Number,                       // 0-5, Default: 0
  reviewCount: Number,                  // Default: 0
  
  // Location
  location: {
    street: String,
    city: String,                       // Required
    state: String,
    country: String,
    zipCode: String,
    latitude: Number,
    longitude: Number
  },
  
  // Media
  images: [String],                     // Array of URLs
  
  // Pricing
  pricePerNight: Number,                // Required
  currency: String,                     // Default: 'INR'
  
  // Amenities
  amenities: [String],                  // ['WiFi', 'Pool', 'Gym']
  
  // Rooms
  rooms: [{
    roomType: 'Single' | 'Double' | 'Suite' | 'Deluxe',
    capacity: Number,
    price: Number,
    available: Number,
    images: [String],
    amenities: [String]
  }],
  
  // Policies
  cancellationPolicy: String,
  checkInTime: String,                  // e.g., "14:00"
  checkOutTime: String,                 // e.g., "11:00"
  policies: {
    petFriendly: Boolean,
    smokingAllowed: Boolean,
    nightAuditAvailable: Boolean
  },
  
  // Contact
  contact: {
    phone: String,
    email: String,
    website: String
  },
  
  // Featured
  featured: Boolean,                    // Default: false
  
  // Relations
  reviews: [ObjectId],                  // Array of Review IDs
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.hotels.createIndex({ 'location.city': 1, pricePerNight: 1 })
db.hotels.createIndex({ rating: -1 })
db.hotels.createIndex({ featured: 1 })
```

---

## Flight Collection

```javascript
{
  _id: ObjectId,
  
  // Flight Info
  flightNumber: String,                 // Required, Unique
  airline: String,                      // Required
  aircraft: String,                     // e.g., "Boeing 747"
  
  // Departure
  departure: {
    airport: String,
    code: String,                       // e.g., "DEL"
    city: String,
    time: Date                          // Required
  },
  
  // Arrival
  arrival: {
    airport: String,
    code: String,                       // e.g., "BOM"
    city: String,
    time: Date                          // Required
  },
  
  // Journey Details
  duration: String,                     // e.g., "2h 30m"
  stops: Number,                        // Default: 0
  stopDetails: [{
    airport: String,
    code: String,
    duration: String
  }],
  
  // Seats & Pricing
  seats: {
    economy: {
      available: Number,
      price: Number,
      baggage: String                   // e.g., "20kg"
    },
    premium: {
      available: Number,
      price: Number,
      baggage: String
    },
    business: {
      available: Number,
      price: Number,
      baggage: String
    }
  },
  
  // Schedule
  operatingDays: [String],              // ['MON', 'TUE', 'WED', ...]
  
  // Pricing
  basePrice: Number,
  currency: String,                     // Default: 'INR'
  
  // Amenities
  amenities: [String],                  // ['Meal', 'WiFi', 'Charging']
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.flights.createIndex({
  'departure.code': 1,
  'arrival.code': 1,
  'departure.time': 1
})
db.flights.createIndex({ airline: 1 })
```

---

## Bus Collection

```javascript
{
  _id: ObjectId,
  
  // Bus Info
  busNumber: String,                    // Required, Unique
  operatorName: String,                 // Required
  
  // Route
  route: {
    from: {
      city: String,
      code: String,
      terminal: String
    },
    to: {
      city: String,
      code: String,
      terminal: String
    }
  },
  
  // Schedule
  departureTime: Date,                  // Required
  arrivalTime: Date,                    // Required
  duration: String,                     // e.g., "8h 30m"
  
  // Bus Type
  busType: 'AC' | 'Non-AC' | 'Sleeper' | 'Seater',
  
  // Capacity
  totalSeats: Number,
  availableSeats: Number,
  
  // Seats
  seats: [{
    seatNumber: String,                 // e.g., "1A"
    type: 'window' | 'aisle' | 'middle',
    isAvailable: Boolean,
    price: Number
  }],
  
  // Pricing
  pricePerSeat: Number,
  
  // Amenities
  amenities: [String],                  // ['WiFi', 'Charging', 'Meals']
  
  // Operations
  operatingDays: [String],              // ['MON', 'TUE', ...]
  cancellationPolicy: String,
  
  // Ratings
  ratings: {
    safety: Number,                     // 0-5
    comfort: Number,                    // 0-5
    cleanliness: Number                 // 0-5
  },
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.buses.createIndex({
  'route.from.code': 1,
  'route.to.code': 1,
  departureTime: 1
})
```

---

## Booking Collection

```javascript
{
  _id: ObjectId,
  
  // Reference
  bookingReference: String,             // Required, Unique (BK20240001ABC)
  
  // User & Type
  user: ObjectId,                       // User who booked
  bookingType: 'hotel' | 'flight' | 'bus',
  
  // Hotel Booking Details
  hotelBooking: {
    hotel: ObjectId,
    room: String,
    checkInDate: Date,
    checkOutDate: Date,
    guests: Number,
    rooms: Number,
    pricePerNight: Number,
    totalNights: Number
  },
  
  // Flight Booking Details
  flightBooking: {
    flight: ObjectId,
    passengers: [{
      name: String,
      email: String,
      phone: String,
      dateOfBirth: Date,
      seatNumber: String,
      seatClass: String                // 'economy', 'premium', 'business'
    }],
    departureDate: Date
  },
  
  // Bus Booking Details
  busBooking: {
    bus: ObjectId,
    passengers: [{
      name: String,
      email: String,
      phone: String,
      age: Number,
      seatNumber: String
    }],
    departureDate: Date
  },
  
  // Pricing
  pricing: {
    basePrice: Number,
    taxes: Number,
    discount: Number,
    totalPrice: Number,
    currency: String                    // Default: 'INR'
  },
  
  // Status
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed',
  paymentStatus: 'unpaid' | 'paid' | 'refunded',
  paymentMethod: String,                // 'credit_card', 'simulation'
  
  // Cancellation
  cancellationReason: String,
  cancelledAt: Date,
  
  // Relations
  trip: ObjectId,                       // Associated Trip
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.bookings.createIndex({ user: 1, status: 1 })
db.bookings.createIndex({ bookingReference: 1 })
db.bookings.createIndex({ createdAt: -1 })
```

---

## Post Collection

```javascript
{
  _id: ObjectId,
  
  // Author
  author: ObjectId,                     // User ID (Required)
  
  // Content
  content: String,                      // Required, Max: 5000 chars
  images: [String],                     // Array of URLs
  videos: [String],                     // Array of URLs
  
  // Metadata
  destination: ObjectId,                // Destination ID
  trip: ObjectId,                       // Trip ID
  tags: [String],                       // ['adventure', 'budget']
  
  // Engagement
  likes: [ObjectId],                    // Array of User IDs
  comments: [{
    user: ObjectId,
    content: String,
    likes: [ObjectId],
    createdAt: Date
  }],
  shares: Number,                       // Default: 0
  
  // Privacy
  visibility: 'public' | 'friends' | 'private',
  
  // Location
  location: {
    latitude: Number,
    longitude: Number,
    name: String
  },
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.posts.createIndex({ author: 1, createdAt: -1 })
db.posts.createIndex({ destination: 1 })
db.posts.createIndex({ likes: 1 })
```

---

## Review Collection

```javascript
{
  _id: ObjectId,
  
  // Author
  user: ObjectId,                       // Reviewer (Required)
  
  // Target
  target: 'hotel' | 'destination' | 'flight' | 'bus',
  targetId: ObjectId,                   // ID of reviewed item
  
  // Rating & Content
  rating: Number,                       // 1-5 (Required)
  title: String,
  content: String,                      // Required
  images: [String],                     // Photos from review
  
  // Verification
  verified: Boolean,                    // User actually visited
  
  // Helpfulness
  helpful: Number,                      // Default: 0
  unhelpful: Number,                    // Default: 0
  likes: [ObjectId],                    // User IDs who liked
  
  // Responses
  replies: [{
    user: ObjectId,
    content: String,
    createdAt: Date
  }],
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.reviews.createIndex({ targetId: 1, target: 1 })
db.reviews.createIndex({ user: 1 })
db.reviews.createIndex({ rating: -1, helpful: -1 })
```

---

## Trip Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  title: String,                        // Required
  user: ObjectId,                       // Creator (Required)
  destination: ObjectId,                // Primary destination
  
  // Dates
  startDate: Date,                      // Required
  endDate: Date,                        // Required
  
  // Budget
  budget: Number,
  budgetSpent: Number,
  
  // Details
  description: String,
  images: [String],
  
  // Status
  status: 'planning' | 'ongoing' | 'completed',
  
  // Collaboration
  travelers: [ObjectId],                // Other travelers
  
  // Related
  bookings: [ObjectId],                 // Booking IDs
  
  // Itinerary
  itinerary: [{
    day: Number,
    activities: [String],
    location: String,
    notes: String
  }],
  
  // Privacy
  visibility: 'public' | 'friends' | 'private',
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.trips.createIndex({ user: 1, status: 1 })
db.trips.createIndex({ startDate: 1 })
```

---

## ChatMessage Collection

```javascript
{
  _id: ObjectId,
  
  // Participants
  sender: ObjectId,                     // Sender User ID (Required)
  recipient: ObjectId,                  // Recipient User ID (Required)
  
  // Message
  content: String,                      // Required
  images: [String],                     // Attached images
  
  // Status
  isRead: Boolean,                      // Default: false
  readAt: Date,
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.chatmessages.createIndex({
  sender: 1,
  recipient: 1,
  createdAt: -1
})
db.chatmessages.createIndex({ recipient: 1, isRead: 1 })
```

---

## Destination Collection

```javascript
{
  _id: ObjectId,
  
  // Name & Description
  name: String,                         // Required, Unique
  description: String,
  images: [String],
  
  // Location
  location: {
    latitude: Number,
    longitude: Number,
    address: String,
    city: String,
    state: String,
    country: String
  },
  
  // Travel Info
  bestSeasons: [String],                // ['summer', 'winter', 'monsoon']
  activities: [String],                 // ['trekking', 'water sports']
  tags: [String],
  
  // Budget Estimate
  budgetEstimate: {
    budget: Number,                     // Budget option price
    midRange: Number,                   // Mid-range price
    luxury: Number,                     // Luxury price
    currency: String                    // Default: 'INR'
  },
  
  // Attractions
  attractions: [{
    name: String,
    description: String,
    type: String,                       // 'adventure', 'cultural', 'religious'
    image: String
  }],
  
  // Related
  accommodations: [ObjectId],           // Hotel IDs
  
  // Ratings
  rating: Number,                       // 0-5
  reviewCount: Number,
  
  // Popularity
  popularity: Number,                   // Default: 0
  trending: Boolean,                    // Default: false
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.destinations.createIndex({ trending: 1, popularity: -1 })
db.destinations.createIndex({ 'location.city': 1 })
```

---

## Relationship Diagram

```
User
├─ followers (→ User)
├─ following (→ User)
├─ savedPlaces (→ Destination)
├─ Posts
├─ Trips
├─ Bookings
├─ Reviews
└─ ChatMessages

Hotel
├─ Reviews
├─ Bookings
└─ Destination

Flight
└─ Bookings

Bus
└─ Bookings

Booking
├─ User
├─ Hotel/Flight/Bus
└─ Trip

Post
├─ author (→ User)
├─ comments.user (→ User)
├─ likes (→ User)
└─ destination (→ Destination)

Review
├─ user (→ User)
└─ targetId (→ Hotel/Destination/etc)

Trip
├─ user (→ User)
├─ travelers (→ User)
├─ destination (→ Destination)
└─ bookings (→ Booking)

ChatMessage
├─ sender (→ User)
└─ recipient (→ User)

Destination
└─ accommodations (→ Hotel)
```

---

## Query Examples

### Find hotels by city and price range
```javascript
db.hotels.find({
  'location.city': 'Bali',
  pricePerNight: { $gte: 2000, $lte: 10000 }
}).sort({ rating: -1 })
```

### Find user's bookings
```javascript
db.bookings.find({
  user: ObjectId("..."),
  status: 'confirmed'
}).sort({ createdAt: -1 })
```

### Find posts from following users
```javascript
db.posts.find({
  author: { $in: [followingUserIds] },
  visibility: { $in: ['public', 'friends'] }
}).sort({ createdAt: -1 })
```

### Aggregate: User's total booking value
```javascript
db.bookings.aggregate([
  { $match: { user: ObjectId("...") } },
  { $group: {
    _id: null,
    totalSpent: { $sum: '$pricing.totalPrice' },
    count: { $sum: 1 }
  }}
])
```

---

**Schema Version**: 1.0  
**Last Updated**: January 2024
