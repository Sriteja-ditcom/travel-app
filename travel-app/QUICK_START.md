# Quick Start Guide - Travel App

## 🎯 5-Minute Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env

# Edit .env with your MongoDB URI:
# MONGODB_URI=mongodb://localhost:27017/travel-app

npm run dev
# ✅ Backend running on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install  
cp .env.example .env

# .env should have:
# VITE_API_URL=http://localhost:5000/api

npm run dev
# ✅ Frontend running on http://localhost:5173
```

### Database Setup
```bash
# Option 1: Local MongoDB
mongod

# Option 2: MongoDB Atlas (Cloud)
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create cluster
# 3. Get connection string
# 4. Add to backend/.env
```

---

## 📱 Testing the App

### 1. Create Account
```
Go to http://localhost:5173/register
Fill: firstName, lastName, email, password
Click: Create Account
```

### 2. Login
```
Go to http://localhost:5173/login
Enter: email, password
```

### 3. Search Hotels
```
Home page
Input: Destination (e.g., "Bali")
Click: Search Hotels
```

### 4. View Hotel Details
```
Click on any hotel card
View: Rooms, amenities, pricing
```

### 5. Post on Social Feed
```
Go to Feed page (if logged in)
Click: Create Post
Add: Content, images, tags
Click: Post
```

---

## 🔧 Common Commands

### Backend
```bash
npm run dev          # Development with auto-reload
npm test             # Run tests
npm start            # Production mode
```

### Frontend
```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview build
npm test             # Run tests
```

### Database
```bash
mongod               # Start local MongoDB
mongo                # Connect to MongoDB shell
```

---

## 🐛 Common Issues & Solutions

### **MongoDB Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
- Make sure MongoDB is running: mongod
- Check connection string in .env
- Verify MongoDB is installed
```

### **Port Already in Use**
```
Error: listen EADDRINUSE :::5000

Solution:
- Change PORT in backend/.env
- Or kill process: lsof -ti:5000 | xargs kill -9
```

### **CORS Error**
```
Error: Access to XMLHttpRequest blocked by CORS

Solution:
- Check backend CORS settings in src/index.js
- Verify FRONTEND_URL in .env
- Frontend URL must match origin
```

### **Blank Page on Frontend**
```
Solution:
- Check browser console for errors
- Verify backend is running: curl http://localhost:5000/api/health
- Check VITE_API_URL in frontend/.env
```

---

## 📝 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel-app
JWT_SECRET=your_secret_key_change_in_prod
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_ENV=development
```

---

## 📚 File Structure Cheatsheet

### Key Backend Files
```
backend/src/
├── index.js              ← Server entry point
├── models/               ← Database schemas
│   └── User.js, Hotel.js, Post.js, ...
├── controllers/          ← Route handlers
├── routes/               ← API endpoints
└── middleware/           ← Auth, errors
```

### Key Frontend Files
```
frontend/src/
├── App.jsx               ← Main component
├── pages/                ← Route pages
├── components/           ← Reusable components
├── store/                ← Redux state
└── services/api/         ← API client
```

---

## 🚀 Useful API Endpoints to Test

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@test.com",
    "password": "test123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@test.com",
    "password": "test123"
  }'
```

### Get Featured Hotels
```bash
curl http://localhost:5000/api/hotels/featured
```

### Search Hotels
```bash
curl "http://localhost:5000/api/hotels/search?city=Bali&minPrice=2000&maxPrice=10000"
```

---

## 💰 Features Overview

| Feature | Status | File |
|---------|--------|------|
| User Auth (Email/Pass) | ✅ | authController.js |
| User Register | ✅ | authController.js |
| Hotel Search | ✅ | hotelController.js |
| Hotel Details | ✅ | hotelController.js |
| Hotel Booking | ✅ | bookingController.js |
| Social Feed | ✅ | postController.js |
| Posts/Comments | ✅ | postController.js |
| Follow/Unfollow | ✅ | authController.js |
| User Dashboard | ✅ | DashboardPage.jsx |
| Flight Search | 📋 | Soon |
| Payment Gateway | 📋 | Soon |
| Push Notifications | 📋 | Soon |

---

## 🎓 Learning Resources

### MERN Stack
- [MERN Tutorial](https://mern.io/)
- [Express.js Docs](https://expressjs.com/)
- [MongoDB/Mongoose](https://mongoosejs.com/)
- [React Docs](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

### Tools & Libraries
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- [Socket.io](https://socket.io/)

---

## 📞 Quick Help

### Forgot JWT Secret?
```bash
# Generate a new one
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### View Database
```bash
# Using mongo shell
mongo
> use travel-app
> db.users.find()
> db.hotels.find()
```

### Reset Database
```bash
# Delete all collections
mongo
> use travel-app
> db.dropDatabase()
```

### View API Calls in Console
```javascript
// In browser console
// Open DevTools → Network tab → XHR
// All API calls will appear there
```

---

## ✅ Checklist Before Deployment

- [ ] Changed JWT_SECRET in .env
- [ ] Updated MongoDB URI (use Atlas)
- [ ] Set NODE_ENV=production
- [ ] Updated FRONTEND_URL to production domain
- [ ] npm run build (frontend)
- [ ] Tested all core features
- [ ] Checked console for errors
- [ ] Added error logging
- [ ] Enabled rate limiting
- [ ] Setup CORS properly
- [ ] Added environment variables to hosting
- [ ] Tested on different browsers

---

## 🎯 Next Steps

1. **Explore Code**: Read through controllers and models
2. **Try API**: Test endpoints with Postman/curl
3. **Customize**: Change colors, add features
4. **Deploy**: Follow deployment guide in SETUP_GUIDE.md
5. **Contribute**: Add new features, fix bugs

---

## 📖 Documentation Reference

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Project overview |
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Detailed setup & deployment |
| [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) | Complete API reference |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design & patterns |
| [SCHEMA_REFERENCE.md](./SCHEMA_REFERENCE.md) | Database schema details |

---

## 🆘 Still Need Help?

1. **Check Documentation**: Read SETUP_GUIDE.md
2. **Look at Code**: Controllers explain business logic
3. **Check Browser Console**: For client-side errors
4. **Check Terminal**: For server-side errors
5. **Search Issues**: Check GitHub issues
6. **Ask in Discord**: Join community

---

**Good Luck! Happy Coding! 🚀**

Questions? Issues? Drop an issue on GitHub or check the docs above!
