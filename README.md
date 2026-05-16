# Learning Platform — Auth & Authorization API

## Setup Instructions

1. Extract the zip file
2. Open terminal in the project folder
3. Run: npm install
4. Run: npm run dev

MongoDB must be running on your machine.
Download from: https://www.mongodb.com/try/download/community

## API Endpoints

| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Login and get token |
| GET | /api/users/me | Student + Admin | View own profile |
| PUT | /api/users/me | Student + Admin | Update own profile |
| GET | /api/users | Admin only | View all users |
| GET | /api/users/:id | Admin only | View any user |
| DELETE | /api/users/:id | Admin only | Delete any user |

## Authentication
Send token in every protected request:
Authorization: Bearer <your_token_here>

## Sample Requests

### Register
POST /api/auth/register
{
  "name": "Alice",
  "email": "alice@test.com",
  "password": "pass123"
}

### Login
POST /api/auth/login
{
  "email": "alice@test.com",
  "password": "pass123"
}

### View Profile
GET /api/users/me
Authorization: Bearer <token>

### Update Profile
PUT /api/users/me
Authorization: Bearer <token>
{
  "name": "Alice Updated"
}
