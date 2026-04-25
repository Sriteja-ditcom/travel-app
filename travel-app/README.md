# Travel App - Production-Ready MERN Stack

A comprehensive travel booking and social platform built with **MERN Stack** (MongoDB, Express, React, Node.js).

🌐 **Live Demo**: [Coming Soon]

---

## 🎯 Features

### Core Booking Features
✅ **Hotel Booking** - Search, filter, book hotels  
✅ **Flight Search** - Find and book flights  
✅ **Bus Booking** - Search and reserve bus seats  
✅ **Unified Checkout** - Single checkout for all services  
✅ **Booking Management** - Track, modify, cancel bookings  

### Travel Discovery
✅ **Destination Search** - Explore trending destinations  
✅ **Price Comparison** - Compare prices across properties  
✅ **Seasonal Recommendations** - Smart destination suggestions  
✅ **Budget Estimation** - Trip cost calculator  

### Social Features
✅ **Travel Feed** - Share travel experiences  
✅ **User Profiles** - Follow travelers, view journeys  
✅ **Reviews & Ratings** - Rate hotels and destinations  
✅ **Comments & Likes** - Engage with travel stories  
✅ **Real-time Chat** - Message other travelers  

### User Experience
✅ **JWT Authentication** - Secure user auth  
✅ **Google OAuth** - One-click login  
✅ **Responsive Design** - Mobile-friendly UI  
✅ **Real-time Notifications** - WebSocket updates  
✅ **Dashboard** - Trip planning and management  

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Fast build tool
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.io** - Real-time server
- **Bcrypt** - Password hashing

### DevOps & Deployment
- **Vite** - Frontend build
- **Nodemon** - Backend auto-reload
- **MongoDB Atlas** - Managed database
- **Vercel/Netlify** - Frontend hosting
- **Railway/Heroku** - Backend hosting

---

## 📁 Project Structure

```
travel-app/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── store/           # Redux state
│   │   ├── services/        # API services
│   │   └── utils/           # Utilities
│   └── package.json
│
├── backend/                 # Node.js application
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── controllers/     # Route handlers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   └── config/          # Configuration
│   └── package.json
│
├── SETUP_GUIDE.md           # Installation guide
├── API_DOCUMENTATION.md     # API reference
├── ARCHITECTURE.md          # System design
└── README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB v6+
- npm/yarn

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/travel-app.git
cd travel-app
```

### 2. Setup Backend
```bash
cd backend
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with your settings

# Start server
npm run dev
# Server at http://localhost:5000
```

### 3. Setup Frontend
```bash
cd frontend
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with API URL

# Start development
npm run dev
# App at http://localhost:5173
```

---

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
PUT    /api/auth/profile
POST   /api/auth/follow/:userId
```

### Hotels
```
GET    /api/hotels/search
GET    /api/hotels/featured
GET    /api/hotels/location/:city
GET    /api/hotels/:id
POST   /api/hotels            [ADMIN]
```

### Flights
```
GET    /api/flights/search
GET    /api/flights/:id
POST   /api/bookings/flights  [AUTH]
```

### Bookings
```
GET    /api/bookings          [AUTH]
POST   /api/bookings          [AUTH]
GET    /api/bookings/:id      [AUTH]
PUT    /api/bookings/:id/cancel [AUTH]
```

### Social/Posts
```
POST   /api/posts             [AUTH]
GET    /api/posts/feed        [AUTH]
GET    /api/posts/explore
POST   /api/posts/:id/like    [AUTH]
POST   /api/posts/:id/comment [AUTH]
```

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint specs.

---

## 🏗️ Architecture

### System Design
```
Frontend (React)
     ↓
Redux Store
     ↓
Axios API Client
     ↓
Express Server
     ↓
Controllers → Services → Models
     ↓
MongoDB
```

### Database Design
- **Users**: User profiles, authentication
- **Hotels**: Property listings
- **Bookings**: Reservation records
- **Posts**: Social feed content
- **Reviews**: Ratings and feedback
- **ChatMessages**: User communications
- **Destinations**: Travel locations

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design.

---

## 🔐 Security Features

✅ JWT-based authentication  
✅ Password hashing with bcrypt  
✅ Input validation on both client & server  
✅ CORS protection  
✅ Role-based access control (RBAC)  
✅ Secure MongoDB indexing  
✅ Rate limiting ready  
✅ Environment variables for secrets  

---

## 📊 Database Schemas

### Key Collections
- **Users** - Profiles, followers, following
- **Hotels** - Listings, rooms, amenities
- **Flights** - Routes, schedules, pricing
- **Buses** - Services, seats, schedules
- **Bookings** - Reservations with pricing
- **Posts** - Social content with likes/comments
- **Reviews** - Ratings and feedback
- **Trips** - Itineraries and plann­­ing

See [SCHEMA_REFERENCE.md](./SCHEMA_REFERENCE.md) for complete schema details.

---

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)
```bash
# Set environment variables
# Deploy with git push

# Check health
curl https://your-api.com/api/health
```

### Database (MongoDB Atlas)
- Create cluster
- Add connection string to .env
- Enable IP whitelist

See [SETUP_GUIDE.md](./SETUP_GUIDE.md#-deployment-checklist) for detailed deployment steps.

---

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Run E2E Tests
```bash
npm run test:e2e
```

---

## 📈 Performance Optimization

🚀 **Implemented**
- Lazy loading for routes
- Image optimization
- CSS minification
- Tree shaking
- Batch API requests
- MongoDB indexing

📋 **To Implement**
- Redis caching
- Database query optimization
- API pagination
- CDN integration
- Service workers

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📝 Roadmap

### Phase 1: MVP ✅
- [x] Hotel booking
- [x] Flight search
- [x] Social feed
- [x] User authentication
- [x] Booking management

### Phase 2: Growth
- [ ] Payment gateway integration
- [ ] Advanced filters
- [ ] Trip collaboration
- [ ] Push notifications
- [ ] Analytics dashboard

### Phase 3: Scale
- [ ] Microservices
- [ ] Mobile app
- [ ] AI recommendations
- [ ] Marketplace for local tours
- [ ] Video support

---

## 🐛 Known Issues & Limitations

- Payment integration is simulated (no real transactions)
- Chat is basic implementation
- File uploads use placeholder URLs
- No email verification yet
- Rate limiting not active in dev

---

## 📖 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Installation & configuration
- [API Documentation](./API_DOCUMENTATION.md) - Endpoint specs
- [Architecture](./ARCHITECTURE.md) - System design
- [Schema Reference](./SCHEMA_REFERENCE.md) - Database details

---

## 📞 Support

For issues or questions:
- 📧 Email: support@travelapp.com
- 💬 Discord: [Join Server]
- 🐛 GitHub Issues: [Report Bug]
- 📖 Documentation: [Read Docs]

---

## 📄 License

This project is licensed under [ MIT License](./LICENSE).

---

## 🙏 Acknowledgments

- Icons from Heroicons
- UI inspiration from Airbnb, Goibibo, MakeMyTrip
- MERN community and tutorials
- MongoDB documentation
- React documentation

---

## 👨‍💻 Author

Built with ❤️ by [Your Name]

**Feedback & Suggestions**: [Email](mailto:hello@example.com)

---

## ⭐ Show Your Support

If you found this helpful, please give it a ⭐ on GitHub!

---

**Last Updated**: January 2024  
**Version**: 1.0.0  
**Status**: Production Ready
