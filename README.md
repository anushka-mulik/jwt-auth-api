````md
<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=280&color=0:6C63FF,50:00D4FF,100:00F7FF&text=JWT%20Authentication%20API&fontSize=45&fontAlignY=38&fontColor=ffffff&animation=fadeIn"/>

# 🔐 JWT Authentication API

### Secure User Authentication & Authorization using Node.js, Express.js, MongoDB & JWT

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=600&size=24&duration=3000&pause=1000&color=00F7FF&center=true&vCenter=true&width=800&lines=JWT+Authentication+System;Secure+REST+API;Node.js+%7C+Express.js+%7C+MongoDB;Password+Hashing+with+bcryptjs;Protected+Routes+with+Middleware"/>

<br>

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-FF6B35?style=for-the-badge)
![bcryptjs](https://img.shields.io/badge/bcryptjs-Security-2563EB?style=for-the-badge)

</div>

---

# 🌟 Overview

A secure REST API built using **Node.js**, **Express.js**, **MongoDB**, and **JSON Web Tokens (JWT)**.

This project demonstrates modern backend authentication concepts including:

- User Registration
- User Login
- JWT Authentication
- Password Hashing
- Protected Routes
- User Profile Management
- Update User Information
- Delete User Account

---

# 🚀 Features

| Feature | Description |
|----------|-------------|
| 🔑 Registration | Create a new user account |
| 🔐 Login | Authenticate existing users |
| 🛡️ Password Security | bcryptjs hashing |
| 🎫 JWT Authentication | Secure token generation |
| 🔒 Protected Routes | Middleware-based authorization |
| 👤 User Profile | Retrieve user details |
| ✏️ Update User | Modify user information |
| 🗑️ Delete User | Remove user account |
| 🌐 MongoDB Storage | Persistent database |

---

# 🏗️ Architecture

```text
                ╔════════════════════╗
                ║      CLIENT        ║
                ╚═════════╤══════════╝
                          │
                          ▼
              ╔══════════════════════╗
              ║     EXPRESS API      ║
              ╚═════════╤════════════╝
                        │

       ┌────────────────┼────────────────┐

       ▼                ▼                ▼

  Register User    Login User     Protected Route

       │                │                │

       ▼                ▼                ▼

 bcrypt Hash     Generate JWT     Verify JWT

       │                │                │

       └────────────────┴────────────────┘
                        │
                        ▼

              ╔══════════════════════╗
              ║       MONGODB        ║
              ╚══════════════════════╝
````

---

# 🛠️ Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication & Security

* JSON Web Token (JWT)
* bcryptjs

### Utilities

* dotenv
* cors
* nodemon

---

# 📂 Project Structure

```bash
jwt-auth/
│
├── server.js
├── package.json
├── .env
│
├── models/
│   └── User.js
│
├── middleware/
│   └── auth.js
│
└── routes/
    └── authRoutes.js
```

---

# ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/anushka-mulik/jwt-auth-api.git

cd jwt-auth-api
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

### Run Development Server

```bash
npm run dev
```

### Run Production Server

```bash
npm start
```

---

# 🔑 API Endpoints

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register User    |
| POST   | `/api/auth/login`    | Login User       |
| GET    | `/api/auth/profile`  | Get User Profile |
| PUT    | `/api/auth/update`   | Update User      |
| DELETE | `/api/auth/delete`   | Delete User      |

---

# 📝 Register User

### Endpoint

```http
POST /api/auth/register
```

### Request Body

```json
{
  "name": "Anushka",
  "email": "anushka@example.com",
  "password": "password123"
}
```

### Response

```json
{
  "message": "User Registered"
}
```

---

# 🔓 Login User

### Endpoint

```http
POST /api/auth/login
```

### Request Body

```json
{
  "email": "anushka@example.com",
  "password": "password123"
}
```

### Response

```json
{
  "message": "Login Successful",
  "token": "jwt_token_here"
}
```

---

# 👤 Get Profile

### Endpoint

```http
GET /api/auth/profile
```

### Header

```http
Authorization: Bearer <jwt_token>
```

---

# ✏️ Update User

### Endpoint

```http
PUT /api/auth/update
```

### Header

```http
Authorization: Bearer <jwt_token>
```

---

# 🗑️ Delete User

### Endpoint

```http
DELETE /api/auth/delete
```

### Header

```http
Authorization: Bearer <jwt_token>
```

---

# 🔒 Authentication Flow

```text
Register User
      │
      ▼
Hash Password
      │
      ▼
Store in MongoDB
      │
      ▼
Login User
      │
      ▼
Generate JWT Token
      │
      ▼
Send Token to Client
      │
      ▼
Protected Route Access
      │
      ▼
Verify JWT Middleware
      │
      ▼
Authorized User
```

---

# 🧪 Testing

You can test the API using:

* Thunder Client
* Postman
* Insomnia

### Example Authorization Header

```http
Authorization: Bearer <jwt_token>
```

---

# 🎯 Skills Demonstrated

✅ REST API Development

✅ JWT Authentication

✅ Password Hashing with bcryptjs

✅ MongoDB Integration

✅ Express Middleware

✅ CRUD Operations

✅ Backend Security

✅ Environment Variable Management

---

# 📈 Future Enhancements

* Refresh Tokens
* Email Verification
* Password Reset
* Role-Based Authorization
* Swagger Documentation
* Docker Support
* Automated Testing

---

# 👩‍💻 Author

## Anushka Mulik

Backend Developer | Node.js Enthusiast

Passionate about building secure and scalable backend applications.

---

<div align="center">

### ⭐ Star this repository if you found it useful!

### 🚀 Built with Node.js, Express.js, MongoDB & JWT

</div>
```
