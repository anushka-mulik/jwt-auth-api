mkdir jwt-auth
cd jwt-auth
npm init -y
npm install express mongoose bcryptjs jsonwebtoken dotenv cors
npm install nodemon --save-dev

Create Folder Structure
jwt-auth
│
├── server.js
├── .env
│
├── models
│   └── User.js
│
├── middleware
│   └── auth.js
│
└── routes
    └── authRoutes.js




Thunder Client Testing

Base URL

http://localhost:5000/api/auth
1. POST Register

Method:

POST

URL:

http://localhost:5000/api/auth/register

Body → JSON

{
  "name":"John",
  "email":"john@gmail.com",
  "password":"123456"
}

Response:

{
  "message":"User Registered"
}
2. POST Login

Method:

POST

URL:

http://localhost:5000/api/auth/login

Body:

{
  "email":"john@gmail.com",
  "password":"123456"
}

Response:

{
  "message":"Login Successful",
  "token":"eyJhbGciOi..."
}

Copy token.

3. GET Profile

Method:

GET

URL:

http://localhost:5000/api/auth/profile

Headers:

Authorization : paste_token_here

Send Request.

Response:

{
  "_id":"...",
  "name":"John",
  "email":"john@gmail.com"
}

This proves JWT validation middleware works.

4. PUT Update User

Method:

PUT

URL:

http://localhost:5000/api/auth/update

Headers:

Authorization : paste_token_here

Body:

{
  "name":"John Updated"
}

Response:

{
  "message":"Updated"
}
5. DELETE User

Method:

DELETE

URL:

http://localhost:5000/api/auth/delete

Headers:

Authorization : paste_token_here

Response:

{
  "message":"User Deleted"
}
