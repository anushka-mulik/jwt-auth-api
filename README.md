<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=280&color=0:6C63FF,50:00D4FF,100:00F7FF&text=JWT%20Authentication%20API&fontSize=45&fontAlignY=38&fontColor=ffffff&animation=fadeIn"/>

# 🔐 JWT Authentication API

### Secure User Authentication & Authorization using Node.js, Express.js, MongoDB & JWT

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=600&size=24&duration=3000&pause=1000&color=00F7FF&center=true&vCenter=true&width=800&lines=JWT+Authentication+System;Secure+REST+API;Node.js+%7C+Express.js+%7C+MongoDB;Password+Hashing+with+bcryptjs;Protected+Routes+with+Middleware"/>

<br/>

<img src="https://skillicons.dev/icons?i=nodejs,express,mongodb,javascript,git,github,vscode" />

<br/><br/>

![GitHub Stars](https://img.shields.io/github/stars/anushka-mulik/jwt-auth-api?style=for-the-badge)
![GitHub Forks](https://img.shields.io/github/forks/anushka-mulik/jwt-auth-api?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

</div>

---

# 🚀 Project Overview

JWT Authentication API is a secure backend application built using:

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

This project implements a complete authentication system with:

- User Registration
- User Login
- JWT Token Authentication
- Password Hashing
- Protected Routes
- Profile Management
- User Update
- Account Deletion

---

# ✨ Features

| Feature | Description |
|---|---|
| 🔑 Register | Create a new user account |
| 🔐 Login | Authenticate users securely |
| 🛡 Password Hashing | Secure password storage using bcryptjs |
| 🎫 JWT Authentication | Token-based authorization |
| 🔒 Protected Routes | Middleware-based route security |
| 👤 Profile API | Fetch authenticated user details |
| ✏ Update User | Modify user information |
| 🗑 Delete User | Remove user account |
| 🌐 MongoDB | Database persistence |

---

# 🏗️ Application Architecture

```text
                 CLIENT
                    |
                    |
                    ▼

             EXPRESS SERVER

                    |
       ┌────────────┼────────────┐
       ▼            ▼            ▼

   REGISTER       LOGIN     PROTECTED ROUTES

       |            |            |

       ▼            ▼            ▼

 bcrypt Hash    Generate JWT   Verify JWT

                    |
                    ▼

              MongoDB Database
```

---

# 🛠️ Tech Stack

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JSON Web Token (JWT)
- bcryptjs

## Development Tools

- Nodemon
- Thunder Client
- dotenv
- cors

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

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/anushka-mulik/jwt-auth-api.git

cd jwt-auth-api
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## 4. Run Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Server:

```
http://localhost:5000
```

---

# 🔑 API Documentation

## Register User

### POST

```
/api/auth/register
```

### Request Body

```json
{
  "name": "Anushka",
  "email": "anushka@gmail.com",
  "password": "123456"
}
```

---

## Login User

### POST

```
/api/auth/login
```

### Request Body

```json
{
  "email": "anushka@gmail.com",
  "password": "123456"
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

## Get Profile

### GET

```
/api/auth/profile
```

Header:

```
Authorization: Bearer <token>
```

---

## Update User

### PUT

```
/api/auth/update
```

Header:

```
Authorization: Bearer <token>
```

---

## Delete User

### DELETE

```
/api/auth/delete
```

Header:

```
Authorization: Bearer <token>
```

---

# 🔐 Authentication Flow

```text
User Registration

        ↓

Password Hashing

        ↓

Save User in MongoDB

        ↓

User Login

        ↓

Generate JWT Token

        ↓

Send Token

        ↓

JWT Middleware Verification

        ↓

Access Protected Routes
```

---

# 🧪 API Testing

Tested using:

- Thunder Client
- Postman

Protected request header:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 🎯 Skills Demonstrated

✅ REST API Development  
✅ JWT Authentication  
✅ Password Security  
✅ Express Middleware  
✅ MongoDB Integration  
✅ CRUD Operations  
✅ Backend Architecture  
✅ Environment Configuration  

---

# 🔮 Future Improvements

- Refresh Token System
- Email Verification
- Password Reset
- Role Based Authentication
- Swagger Documentation
- Docker Deployment
- Automated Testing

---

# 👨‍💻 Author

## Anushka Mulik

Backend Developer | Node.js Enthusiast

Building secure and scalable backend applications.

---

<div align="center">

⭐ If you like this project, consider starring the repository!

Built with ❤️ using Node.js + Express.js + MongoDB + JWT

</div>
