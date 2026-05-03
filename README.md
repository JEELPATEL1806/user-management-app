# User Management App

A full stack user management application built with React, Node.js, Express, MongoDB, and Socket.io.

---

## Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs
- **Real-time**: Socket.io

---

## Project Structure

```
user-mgmt-app/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Toast.jsx
    │   │   └── UserForm.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── socket.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

---

## Prerequisites

Make sure you have these installed:

- Node.js (v16 or above)
- MongoDB (running locally)
- npm

---

## Step 1: Set Up MongoDB

1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **Windows**: Run `mongod` in terminal or start via Services
   - **macOS**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`
3. MongoDB will run on `mongodb://localhost:27017` by default
4. The app will automatically create a database called `usermgmt`

---

## Step 2: Run the Backend

```bash
# Go to backend folder
cd user-mgmt-app/backend

# Install dependencies
npm install

# Start the server (development mode with auto-restart)
npm run dev

# OR start normally
npm start
```

Backend will run on: http://localhost:5000

**Check the .env file** — make sure it looks like this:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/usermgmt
JWT_SECRET=mysecretkey123
```

You can change `JWT_SECRET` to any random string you want.

---

## Step 3: Run the Frontend

Open a new terminal window:

```bash
# Go to frontend folder
cd user-mgmt-app/frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Frontend will run on: http://localhost:5173

---

## Step 4: Use the App

1. Open your browser and go to http://localhost:5173
2. Click "Register" to create a new account
3. Login with your credentials
4. You'll be taken to the Dashboard where you can:
   - See all users in a table
   - Add new users using the "+ Add User" button
   - Edit existing users with the "Edit" button
   - Delete users with the "Delete" button
   - Search users by name or email
5. Real-time notifications appear in the top-right corner whenever a user is added or deleted

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Users (Protected - requires JWT token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create new user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

---

## Features

- **JWT Authentication**: Token stored in localStorage, auto-attached to all API requests
- **Password Hashing**: bcryptjs with salt rounds
- **Protected Routes**: Dashboard not accessible without login
- **Real-time Notifications**: Socket.io notifies when users are added/deleted
- **Search**: Filter users by name or email
- **Responsive UI**: Works on desktop and mobile

---

## Common Issues

**MongoDB not connecting?**
- Make sure MongoDB service is running
- Check if port 27017 is free
- Try running `mongosh` in terminal to verify MongoDB is up

**CORS errors?**
- Make sure backend is running on port 5000
- Make sure frontend is running on port 5173

**Token errors?**
- Clear localStorage in browser dev tools and login again
