# Complete MongoDB & OAuth Setup Guide

## 🗄️ PART 1: MongoDB Setup

### What is MongoDB?
MongoDB is a **NoSQL database** that stores data as JSON-like documents. Unlike traditional SQL databases with tables, MongoDB has **collections** containing **documents**.

```
Traditional SQL:        MongoDB:
┌─────────────────┐    ┌──────────────────────┐
│   Users Table   │    │ Users Collection     │
├─────────────────┤    ├──────────────────────┤
│ ID | Name|Email │    │ {                    │
│ 1  | John|j@... │    │   _id: ObjectId(...) │
│ 2  | Jane|j@... │    │   name: "John",      │
└─────────────────┘    │   email: "j@...",    │
                       │   isVerified: true   │
                       │ }                    │
                       └──────────────────────┘
```

### How Your App Uses MongoDB

**Current Setup:**
- **Backend Server**: Node.js + Express (port 5000)
- **Database**: MongoDB (running locally or cloud)
- **Frontend**: React (port 5173)

**Data Flow:**
```
Frontend (React)
     ↓ HTTP Request
Backend (Express)
     ↓ Query/Save
MongoDB
     ↓ Returns Data
Backend (Express)
     ↓ JSON Response
Frontend (React)
```

### Installation Steps

#### Option 1: Local MongoDB (Mac/Linux/Windows)
1. Download from: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. Start MongoDB service:
   - **Windows**: `mongod` in PowerShell
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo service mongod start`

4. Default connection string: `mongodb://localhost:27017/travel-app`

#### Option 2: MongoDB Atlas (Cloud) - RECOMMENDED
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster (free tier available)
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/travel-app`
5. Update your `.env` file with this URI

### Backend Data Flow When User Registers

```json
Frontend Sends:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "secret123"
}
          ↓
Backend Receives:
- Hash the password using bcrypt (never store plain text!)
- Create user document:
  {
    "_id": ObjectId("507f1f77bcf86cd799439011"),
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "$2b$10$encrypted...", ← Hashed password
    "googleId": null,
    "facebookId": null,
    "authProvider": "local",
    "isVerified": false,
    "createdAt": "2024-04-12T...",
    "updatedAt": "2024-04-12T..."
  }
          ↓
Store in MongoDB Users Collection
          ↓
Return to Frontend:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### Backend Data Flow When User Logs In

```
Frontend Sends:
{
  "email": "john@example.com",
  "password": "secret123"
}
        ↓
Backend:
1. Find user in MongoDB by email
2. Get their password hash from DB (select: '+password')
3. Compare: bcrypt.compare(inputPassword, hashedPassword)
4. If match → Generate JWT token → Return token
5. If no match → Return "Invalid credentials" error
        ↓
Frontend Receives token:
- Saves token to localStorage
- Uses token in future API requests as: Authorization: Bearer <token>
- Every protected endpoint checks this token with verifyToken middleware
```

---

## 🔐 PART 2: Security Best Practices

### 1. Password Hashing (Already Implemented ✅)
```javascript
// ✅ CORRECT - Password hashed before saving
const hashedPassword = await hashPassword(password); // bcrypt with salt rounds
await User.create({ password: hashedPassword });

// ❌ WRONG - Never store plain text
await User.create({ password: plainTextPassword });
```

### 2. JWT Secret (Update in .env)
```env
# ❌ BAD - Default secret
JWT_SECRET=your_jwt_secret_key

# ✅ GOOD - Strong random secret
JWT_SECRET=nlLDc@9#kR$2mP&uVwX%vB(dE[fGhIjK!mNoPqRsT
```

Generate a strong secret:
```bash
# Run in terminal to generate random secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Environment Variables Security
✅ **CORRECT** - Variables in `.env`:
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/travel-app
JWT_SECRET=super_secret_key
```

✅ **Never commit `.env` to Git**:
```bash
# In .gitignore
.env
.env.local
.env.*.local
```

### 4. HTTPS in Production
```javascript
// In production, always use HTTPS
const cookieOptions = {
  httpOnly: true,      // Can't be accessed via JavaScript
  secure: true,        // Only sent over HTTPS
  sameSite: 'strict'   // CSRF protection
};
```

### 5. Rate Limiting (Optional but Recommended)
```bash
npm install express-ratelimit
```

```javascript
import rateLimit from 'express-ratelimit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many login attempts, please try again later'
});

router.post('/login', loginLimiter, authController.login);
```

---

## 🔑 PART 3: Google/Facebook/Instagram OAuth Setup

### Google OAuth Setup

1. **Go to**: https://console.cloud.google.com
2. **Create Project**:
   - Click "Select a Project" → Create New Project
   - Name: "Travel App"
   - Click Create

3. **Enable Google+ API**:
   - In sidebar: APIs & Services → Library
   - Search: "Google+ API"
   - Click Enable

4. **Create OAuth Credentials**:
   - APIs & Services → Credentials
   - Click "Create Credentials" → OAuth 2.0 Client ID
   - Choose: Web Application
   - Name: "Travel App Web Client"
   - Authorized redirect URIs:
     ```
     http://localhost:5000/api/auth/google/callback
     https://yourdomain.com/api/auth/google/callback (for production)
     ```
   - Click Create
   - Copy: Client ID and Client Secret

5. **Update .env**:
   ```env
   GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your_client_secret
   ```

---

### Facebook OAuth Setup

1. **Go to**: https://developers.facebook.com
2. **Create App**:
   - My Apps → Create App
   - App Type: Consumer
   - Fill details and Create App

3. **Add Facebook Login**:
   - In Products, add "Facebook Login"
   - Settings → Client OAuth Settings:
     - Redirect URIs:
       ```
       http://localhost:5000/api/auth/facebook/callback
       https://yourdomain.com/api/auth/facebook/callback
       ```
     - Save

4. **Get Credentials**:
   - Settings → Basic
   - Copy: App ID and App Secret

5. **Update .env**:
   ```env
   FACEBOOK_APP_ID=your_app_id
   FACEBOOK_APP_SECRET=your_app_secret
   ```

---

### Instagram OAuth Setup

1. **Note**: Instagram uses Facebook's authentication system
2. **Use same credentials from Facebook setup**
3. **Go to**: https://developers.facebook.com/docs/instagram-api/overview

4. **Update .env**:
   ```env
   INSTAGRAM_APP_ID=your_app_id
   INSTAGRAM_APP_SECRET=your_app_secret
   ```

---

## 🧪 PART 4: Testing the Full Flow

### Test Register Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "Test@1234"
  }'
```

**Expected Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### Test Login Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Test@1234"
  }'
```

### Test Protected Endpoint (Get Profile)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📱 PART 5: MongoDB Collections Explanation

Your app creates these collections automatically:

### 1. Users Collection
```json
{
  "_id": ObjectId,
  "firstName": String,
  "lastName": String,
  "email": String,
  "password": String (hashed),
  "googleId": String or null,
  "facebookId": String or null,
  "instagramId": String or null,
  "authProvider": String ("local", "google", "facebook", "instagram"),
  "profilePicture": String (URL),
  "bio": String,
  "location": String,
  "isVerified": Boolean,
  "role": String ("user" or "admin"),
  "followers": [ObjectId],
  "following": [ObjectId],
  "createdAt": Date,
  "updatedAt": Date
}
```

### 2. Posts Collection
```json
{
  "_id": ObjectId,
  "content": String,
  "author": ObjectId (references User),
  "likes": [ObjectId],
  "comments": [{
    "author": ObjectId,
    "content": String,
    "createdAt": Date
  }],
  "destination": ObjectId,
  "createdAt": Date
}
```

### 3. Hotels Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "location": String,
  "rating": Number,
  "price": Number,
  "images": [String],
  "description": String,
  "amenities": [String],
  "createdAt": Date
}
```

---

## 🚀 PART 6: Running Everything

### Terminal 1 - Backend
```powershell
cd backend
npm install
npm run dev
# Output: 🚀 Server running on http://localhost:5000
```

### Terminal 2 - Frontend
```powershell
cd frontend
npm install
npm run dev
# Output: ➜ Local: http://localhost:5173/
```

### MongoDB
**Local**: Mongod should be running
**Cloud**: Connection via .env string

---

## 🔄 Complete User Journey

```
1. USER VISITS APP (Frontend)
   ↓
2. CLICKS "LOGIN"
   ↓
3. TWO OPTIONS:
   
   a) Email/Password:
      - User enters email & password
      - Frontend sends to: POST /api/auth/login
      - Backend validates against MongoDB
      - Returns JWT token
      
   b) Social Login:
      - User clicks "Google/Facebook/Instagram"
      - Redirects to OAuth provider
      - User authorizes app
      - Provider redirects to: /api/auth/[provider]/callback
      - Backend receives profile info
      - Backend checks if user exists in MongoDB:
         • If YES: Return existing user
         • If NO: Create new user from OAuth data
      - Backend generates JWT token
      - Redirects to Frontend with token in URL
      - Frontend saves token to localStorage
   
   ↓
4. FRONTEND STORES TOKEN:
   localStorage.setItem('token', data.token)
   
   ↓
5. ALL FUTURE REQUESTS include token:
   Authorization: Bearer eyJhbGci...
   
   ↓
6. BACKEND VALIDATES TOKEN with verifyToken middleware
   - Decrypts token using JWT_SECRET
   - Extracts userId
   - Queries MongoDB for user
   - Allows request to proceed
   
   ↓
7. USER IS LOGGED IN & CAN ACCESS:
   - /profile (get user info from DB)
   - /hotels (get from DB)
   - /posts (get from DB)
   - Can like posts (updates DB)
   - Can follow users (updates followers array)
```

---

## ✅ Checklist

After completing this setup:

- [ ] `.env` file created with all credentials
- [ ] MongoDB is running (local or Atlas)
- [ ] Backend npm packages installed
- [ ] Passport strategies configured
- [ ] Routes updated with OAuth endpoints
- [ ] Frontend login page updated with social buttons
- [ ] Auth success page created
- [ ] Tested register/login with email/password
- [ ] Tested Google login
- [ ] Tested Facebook login
- [ ] Tested Instagram login
- [ ] Token saved to localStorage
- [ ] Protected routes working with JWT

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB connection timeout | Ensure MongoDB service is running, check connection string |
| OAuth redirect not working | Verify redirect URIs match in provider settings & .env |
| Token not saving | Check localStorage in DevTools, verify response format |
| User not found after social login | Check if OAuth response includes email field |
| CORS errors | Verify `FRONTEND_URL` in .env matches frontend URL |

---

## 📚 Additional Resources

- MongoDB Docs: https://docs.mongodb.com/manual/
- Passport.js: http://www.passportjs.org/
- JWT Explained: https://jwt.io/
- OAuth 2.0: https://oauth.net/2/
