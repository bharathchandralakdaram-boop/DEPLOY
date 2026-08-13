# CampusFix – Campus Complaint & Service Tracker (Unified Full-Stack)

A unified full-stack college campus complaint and maintenance operations platform built with **React + Vite** (frontend) and **Node.js + Express** (REST API backend).

---

## 📁 Combined Project Structure

```
campusfix/
├── package.json              # Root script manager (concurrent dev, install:all, build)
├── .env.example              # Environment variables template
├── .env                      # Local environment configuration
├── README.md                 # Complete full-stack documentation
├── client/                   # Frontend SPA (React + Vite + Vanilla CSS)
│   ├── package.json
│   ├── vite.config.js        # Configured with local API proxy to port 5000
│   ├── index.html
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx           # App routes & sidebar/navbar wrapper layouts
│   │   ├── index.css         # Clean SaaS style sheet & responsive design system
│   │   ├── api/
│   │   │   └── api.js        # REST API fetch calls with offline fallback data
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ComplaintContext.jsx
│   │   ├── components/       # Reusable components (Cards, Tables, Timelines, Badges)
│   │   └── pages/            # Student & Admin pages
└── server/                   # REST API backend (Node.js + Express)
    ├── package.json
    ├── server.js             # Express entry point (serves API & production static build)
    ├── data/
    │   └── complaints.js      # In-memory complaints data store (8+ seed items)
    ├── middleware/
    │   └── errorHandler.js    # Central JSON error handling & 404
    ├── controllers/           # Complaint operations, stats & auth controllers
    └── routes/                # Express router mounts
```

---

## 🛠️ Environment Configuration

Create a `.env` file in the root directory:
```env
PORT=5000
VITE_API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

---

## ⚡ Setup & Run Commands

All commands can be run from the root `campusfix/` folder:

### 1. Install All Dependencies (Root, Server & Client)
```bash
npm run install:all
```

### 2. Run in Development Mode (Runs Frontend & Backend Concurrently)
```bash
npm run dev
```
- **Frontend URL**: `http://localhost:3000` (auto-proxies `/api` calls to port 5000)
- **Backend API**: `http://localhost:5000`

### 3. Build Client Production Bundle
```bash
npm run build
```
- Compiles the React app into `client/dist/` which the Express server serves in production mode.

### 4. Run Production Server
```bash
npm start
```
- Starts the Express backend on `PORT` (default: 5000) serving both the API endpoints and the built frontend SPA.

---

## 📡 API Reference Overview

- **`GET /api/health`** - Checks API server status.
- **`GET /api/stats`** - Calculates dynamic campus stats and breakdowns.
- **`GET /api/complaints`** - Returns complaints. Supports query filters: `category`, `status`, `priority`, and `search`.
- **`GET /api/complaints/:id`** - Retrieves details of a single complaint.
- **`POST /api/complaints`** - Creates a ticket. Fields: `title`, `description`, `category`, `priority`, `location`, `roomNumber`, `studentName`, `studentEmail`, `evidenceImage`.
- **`PUT /api/complaints/:id`** - Modifies ticket fields.
- **`PATCH /api/complaints/:id/status`** - Updates ticket status (`Pending`, `In Progress`, `Resolved`) and appends a log into the updates array.
- **`POST /api/complaints/:id/updates`** - Posts a progress/activity timeline log.
- **`DELETE /api/complaints/:id`** - Deletes a ticket from the in-memory array.
- **`POST /api/auth/login`** - Demo user authentication.

---

## 👤 Test Credentials

Use these demo accounts to log in on the landing page:

- **Student Role**:
  - Email: `student@campusfix.com`
  - Password: `student123`
- **Admin Role**:
  - Email: `admin@campusfix.com`
  - Password: `admin123`

---

## 🌐 Production Deployment Guide

### Option A: Serve Full-Stack App on Render (Single Web Service)
1. Push the entire combined repository to GitHub.
2. In the **Render Dashboard**, create a new **Web Service**.
3. Connect your repository and configure:
   - **Environment**: `Node`
   - **Build Command**: `npm run install:all && npm run build`
   - **Start Command**: `npm start`
4. Add the following Environment Variable under **Environment**:
   - **Key**: `NODE_ENV` | **Value**: `production`
5. Click **Create Web Service**. Express will serve both the backend API and the compiled React build from `client/dist` on a single URL.

### Option B: Decoupled Hosting (Vercel + Render)
1. Deploy the backend folder `server/` to Render. Ensure `FRONTEND_URL` is set to your Vercel deployment domain.
2. Deploy the frontend folder `client/` to Vercel. Set `VITE_API_URL` to your Render backend API URL.
