# DarshanEase

DarshanEase is a full-stack MERN temple darshan ticket booking web app with JWT authentication, booking management, and donation support.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose
- Frontend: React.js, Bootstrap 5
- Auth: JWT, bcryptjs
- Other: cors, dotenv, morgan, axios, react-router-dom, react-toastify

## Project Structure

```
darshan-ease/
├── backend/
└── frontend/
```

## Backend Setup

1. Open terminal in `darshan-ease/backend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Confirm `.env` exists with:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/darshanease
   JWT_SECRET=darshanease_secret_key
   ```
4. (Optional) Seed sample temples:
   ```bash
   npm run seed
   ```
5. Start backend server:
   ```bash
   npm run dev
   ```

Backend runs at `http://localhost:5000`.

## Frontend Setup

1. Open terminal in `darshan-ease/frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start React app:
   ```bash
   npm start
   ```

Frontend runs at `http://localhost:3000` and calls backend APIs at `http://localhost:5000/api`.

## API Routes

- Auth: `/api/auth`
- Temples: `/api/temples`
- Slots: `/api/slots`
- Bookings: `/api/bookings`
- Donations: `/api/donations`

## Default Seed Admin

If you run seed script:

- Email: `admin@darshanease.com`
- Password: `Admin@123`

Use this account to access Admin dashboard features.
