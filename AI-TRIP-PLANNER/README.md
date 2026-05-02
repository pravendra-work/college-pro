# 🌍 Voyara — AI Travel Planner

A full-stack AI-powered travel booking website with hotel search, booking system, and an AI chatbot.

---

## 📁 Project Structure

```
AI-TRIP-PLANNER/
├── frontend/          ← Open in browser directly (no build needed)
│   ├── index.html     ← Home page
│   ├── login.html     ← Login
│   ├── signup.html    ← Sign up
│   ├── hotels.html    ← Hotel listing & search
│   ├── booking.html   ← Hotel booking page
│   ├── chatbot.html   ← AI Travel Assistant
│   ├── dashboard.html ← User dashboard
│   ├── contact.html   ← Contact form
│   ├── css/           ← All stylesheets
│   └── js/            ← All JavaScript files
│
└── backend/           ← Node.js + Express + MongoDB
    ├── server.js      ← Main server
    ├── .env           ← Environment variables (fill this!)
    ├── models/        ← MongoDB schemas
    ├── routes/        ← API endpoints
    ├── controllers/   ← Business logic
    └── middleware/    ← JWT auth
```

---

## 🚀 Step-by-Step Setup Guide

### STEP 1 — Install Prerequisites

Make sure you have these installed:
- **Node.js** (v18+): https://nodejs.org
- **MongoDB** (local) OR a free **MongoDB Atlas** account: https://cloud.mongodb.com
- A code editor like **VS Code**

---

### STEP 2 — Set Up MongoDB

**Option A — Local MongoDB:**
```bash
# Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
# Start MongoDB service:
mongod --dbpath /data/db
```

**Option B — MongoDB Atlas (Recommended for beginners):**
1. Go to https://cloud.mongodb.com → Create free account
2. Create a new Cluster (free tier)
3. Click "Connect" → "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/voyara`)

---

### STEP 3 — Configure Environment Variables

Open `backend/.env` and fill in your values:

```env
MONGO_URI=mongodb://localhost:27017/voyara
# OR for Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/voyara

JWT_SECRET=make_this_a_long_random_string_like_abc123xyz789

ANTHROPIC_API_KEY=sk-ant-...your-key-here...

PORT=5000
```

**Getting your Anthropic API key:**
1. Go to https://console.anthropic.com
2. Sign up / log in
3. Go to "API Keys" → Create new key
4. Copy and paste it into .env

---

### STEP 4 — Install Backend Dependencies

```bash
cd AI-TRIP-PLANNER/backend
npm install
```

This installs: express, mongoose, bcryptjs, jsonwebtoken, cors, @anthropic-ai/sdk, etc.

---

### STEP 5 — Start the Backend Server

```bash
# Make sure you're in the backend folder
npm run dev
# OR
node server.js
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

Test it: Open http://localhost:5000/api/health in your browser.

---

### STEP 6 — Open the Frontend

**Option A — Simple (just open the file):**
- Navigate to `frontend/` folder
- Double-click `index.html` to open in browser
- ⚠️ Note: API calls to backend won't work with `file://` — use Option B

**Option B — Use VS Code Live Server (Recommended):**
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Site opens at `http://127.0.0.1:5500`

**Option C — Use a simple HTTP server:**
```bash
cd AI-TRIP-PLANNER/frontend
npx serve .
# Opens at http://localhost:3000
```

---

### STEP 7 — Test All Features

1. **Home Page** → http://localhost:3000/index.html
2. **Sign Up** → Create a new account
3. **Log In** → Test authentication
4. **Hotels** → Browse and filter hotels
5. **Booking** → Click any hotel → Book it (must be logged in)
6. **Dashboard** → See your bookings
7. **AI Chatbot** → Chat with the AI assistant
8. **Contact** → Submit the contact form

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | /api/auth/signup | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/auth/me | Get current user | Yes |
| GET | /api/hotels | Get all hotels | No |
| GET | /api/hotels/:id | Get hotel by ID | No |
| POST | /api/bookings | Create a booking | Yes |
| GET | /api/bookings/my | Get my bookings | Yes |
| POST | /api/chatbot/message | Send message to AI | No |
| POST | /api/contact | Submit contact form | No |

---

## 🛠️ Troubleshooting

**❌ "Cannot connect to MongoDB"**
- Make sure MongoDB is running locally, OR check your Atlas connection string in .env

**❌ "ANTHROPIC_API_KEY is invalid"**
- Double-check the key in .env — it should start with `sk-ant-`
- Make sure there are no extra spaces

**❌ CORS error in browser**
- Make sure the backend is running on port 5000
- The backend has CORS enabled for all origins

**❌ "Module not found"**
- Run `npm install` again in the backend folder

---

## 🌟 Future Improvements (for later)

- [ ] Google OAuth login
- [ ] Payment gateway (Razorpay / Stripe)
- [ ] Real hotel images via Unsplash API
- [ ] Email confirmation on booking
- [ ] Admin panel for managing hotels
- [ ] Flight search integration
- [ ] Multi-language support

---

Made with ♥ as a College Project |
