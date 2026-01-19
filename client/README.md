# Point Break — MERN Auth Application

## Overview

Point Break is a full-stack MERN application with JWT-based authentication, user registration, and protected profile routes. The app demonstrates secure auth flow, clean UI, and professional React architecture.

## Tech Stack

- Frontend: React, React Router
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT + bcrypt

## Features

- User registration with hashed passwords
- Login with JWT authentication
- Protected profile page accessible only to logged-in users
- Logout functionality
- Responsive and clean UI with minimal styling

## Setup

### Backend

1. `cd server`
2. Install dependencies: `npm install`
3. Create `.env` file with:
4. Run: `npm run dev` (development) or `npm start` (production)

### Frontend

1. `cd client`
2. Install dependencies: `npm install`
3. Create `.env` file with:
4. Run: `npm start` (development)
5. Build for production: `npm run build`

## Usage

1. Register a new account
2. Login with email and password
3. Access the protected profile page
4. Logout to clear session

## Interview Tips

- Explain JWT flow and ProtectedRoute component
- Highlight MongoDB connection & error handling
- Emphasize clean UI and reusable styles
