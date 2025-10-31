Image Search (MERN + OAuth)

Overview

This project implements a full-stack image search app with OAuth authentication and Unsplash integration. Only logged-in users can search. Results render in a 4-column grid with multi-select. The app shows top searches across all users and personal search history.

Tech Stack

- MongoDB, Express.js, React.js (Vite), Node.js
- Passport.js with Google, GitHub, Facebook strategies
- Unsplash Search API

Project Structure

- client — React frontend (Vite)
- server — Express backend with Passport and MongoDB

GitHub Repository

- Repo: https://github.com/Mridul-Tilwaliya/image-search

Prerequisites

- Node.js 18+
- MongoDB running locally (or a connection string)
- OAuth app credentials (Google, GitHub, Facebook)
- Unsplash Access Key

Setup

1) Backend

cd server
npm install

Create a .env file in server with:

PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/image_search_app
SESSION_SECRET=replace_me

# OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# Unsplash
UNSPLASH_ACCESS_KEY=

Start backend:

npm run dev

2) Frontend

cd client
npm install
npm run dev

The client dev server proxies /api and /auth to the backend.

OAuth Redirect URIs (dev)

Configure these callback URLs in each provider:

- Google: http://localhost:5000/auth/google/callback
- GitHub: http://localhost:5000/auth/github/callback
- Facebook: http://localhost:5000/auth/facebook/callback

Also set Authorized JavaScript origin: http://localhost:5173

API Endpoints

- GET /api/top-searches → Top 5 most frequent search terms
- POST /api/search { term } → Saves search and returns Unsplash results
- GET /api/history → Logged-in user’s history
- GET /auth/me → Current user (or 401)
- POST /auth/logout → Logout

Example Requests (cURL)

Note: Auth uses cookies; use a cookie jar to persist between calls.

1) Top Searches (no auth required)

curl -i http://localhost:5000/api/top-searches

2) After logging in via browser, use cookies for API calls (example using curl with cookie jar):

curl -i -c cookies.txt -b cookies.txt -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -d '{"term":"cats"}'

curl -i -c cookies.txt -b cookies.txt http://localhost:5000/api/history

Client Features

- Login buttons for Google, GitHub, Facebook
- Top searches banner
- Search bar → shows "You searched for X — N results"
- 4-column responsive grid with checkbox overlay for multi-select
- Selected counter: "Selected: X images"
- History panel with timestamps

Production Notes

- Set NODE_ENV=production on the server
- Use secure cookies (already auto-configured)
- Set CLIENT_URL to your deployed frontend URL
- Configure provider callback URLs accordingly

License

MIT


