# Authentication System API

A secure authentication system built with **Node.js** and **Express.js** implementing modern authentication features such as JWT authentication, email verification, password reset.

## 🚀 Features

* User Registration
* Email Verification
* User Login with JWT
* Forgot Password
* Reset Password via Email
* Logout

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Nodemailer
* bcrypt

## 📂 Project Structure

```
project-root
│
├── controllers
│   └── authController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   └── User.js
│
├── routes
│   └── authRoutes.js
│
├── utils
│   └── sendEmail.js
│
├── config
│   └── db.js
│
├── server.js
├── package.json
└── README.md
```

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/YOUR_USERNAME/authentication.git
```

2. Navigate to the project folder

```
cd authentication
```

3. Install dependencies

```
npm install
```

4. Create a `.env` file in the root directory

Example:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

5. Start the server

```
npm start
```

Server will run on:

```
http://localhost:5000
```

## 📡 API Endpoints

### Register User

```
POST /api/auth/register
```

### Verify Email

```
GET /api/auth/verify-email/:token
```

### Login

```
POST /api/auth/login
```

### Forgot Password

```
POST /api/auth/forgot-password
```

### Reset Password

```
POST /api/auth/reset-password/:token
```

### Logout

```
POST /api/auth/logout
```

## 🔐 Authentication

Protected routes require a JWT token in the request header.

Example:

```
Authorization: Bearer YOUR_TOKEN
```

## 🧪 Testing

You can test the API using tools like:

* Postman
* Thunder Client

## 📧 Email Service

Password reset and verification emails are sent using **Nodemailer** with Gmail SMTP.

## 📜 License

This project is for educational and learning purposes.
