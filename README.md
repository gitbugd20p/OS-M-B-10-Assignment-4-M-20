# 📦 Express Authentication & Event API – Assignment 4 (M-20)

This is a simple **Express.js REST API** that includes **user authentication** (register, login, profile management) and **event management** (CRUD operations).
It demonstrates JWT-based authentication, middleware usage, secure `.env` configuration, and modular routing with controllers.

> 🔗 GitHub Repo: [OS-M-B-10-Assignment-4-M-20](https://github.com/gitbugd20p/OS-M-B-10-Assignment-4-M-20.git)

---

## 📸 Screenshots

### ✅ Server Running

\=> Server Running ![Server Running!](image.png)

### 📬 Postman Test – User Auth Routes

Register/Login/Profile![User Data](image-1.png)

### 📬 Postman Test – Event Routes

Event CRUD ![Event image](image-2.png)

---

## 📁 Folder Structure

```
Assignment-4-M-20
├── README.md
├── app.js                      # Express app, middleware & DB connection
├── image.png                   # Server running screenshot
├── index.js                    # Entry point
├── package-lock.json
├── package.json
├── src
│   ├── controllers
│   │   ├── eventController.js  # Event-related controller logic
│   │   └── userController.js   # User-related controller logic
│   ├── middlewares
│   │   └── authVerification.js # JWT authentication middleware
│   ├── models
│   │   ├── eventModel.js       # Event schema
│   │   └── userModel.js        # User schema
│   ├── routes
│   │   └── api.js              # All API endpoints (user + event)
│   └── utility
│       └── tokenHelper.js      # JWT token helper functions
└── uploads                     # Uploaded files (static)
```

---

## ⚙️ Features

-   ✅ Express-based REST API
-   ✅ User Authentication with JWT

    -   Register / Login / Logout
    -   View & Update Profile

-   ✅ Event Management (CRUD)
-   ✅ MongoDB connection with Mongoose
-   ✅ Security middleware:

    -   `helmet`
    -   `hpp`
    -   `cors`
    -   `express-rate-limit`
    -   `express-mongo-sanitize`

-   ✅ Cookie-based authentication support
-   ✅ Modular routing & controllers

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/gitbugd20p/OS-M-B-10-Assignment-4-M-20.git
cd OS-M-B-10-Assignment-4-M-20
npm install
```

### 2. Create `.env` File

```env
PORT=3000

DB_URL=your_mongodb_connection_string
DB_USER=your_db_user
DB_PASSWORD=your_db_password

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7
```

### 3. Start the Server

```bash
npm run dev
```

> The server should now be running at: `http://localhost:3000`

---

## 📬 API Endpoints

### 👤 User Routes

| Method | Endpoint                 | Description             |
| ------ | ------------------------ | ----------------------- |
| POST   | `/api/v1/register`       | Register a new user     |
| POST   | `/api/v1/login`          | Login a user            |
| GET    | `/api/v1/logout`         | Logout user             |
| GET    | `/api/v1/user-profile`   | Get logged-in user info |
| PUT    | `/api/v1/update-profile` | Update user profile     |

### 🎟️ Event Routes

| Method | Endpoint                   | Description      |
| ------ | -------------------------- | ---------------- |
| GET    | `/api/v1/events`           | Get all events   |
| POST   | `/api/v1/create-event`     | Create new event |
| GET    | `/api/v1/event/:id`        | Get single event |
| PUT    | `/api/v1/update-event/:id` | Update event     |
| DELETE | `/api/v1/delete-event/:id` | Delete event     |

---

## 🛠️ Dependencies

-   express
-   mongoose
-   dotenv
-   cors
-   helmet
-   hpp
-   express-rate-limit
-   express-mongo-sanitize
-   cookie-parser
-   nodemon

---

## 📝 Notes

-   Start the app with `index.js`, not `app.js`.
-   `.env` must be properly configured before running the server.
-   JWT is used for authentication — keep your secret safe.
-   Use Postman to test routes locally.
-   Screenshots should be placed under `src/assets/images/screenshots/`.

---

## 📚 License

This project is for **practice/educational purposes only**.

---
