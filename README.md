# URL Shortener API

A RESTful URL Shortener API built with **Node.js, Express.js, MongoDB, and Mongoose**. This project allows users to convert long URLs into short links, redirect visitors to the original URLs, and track link clicks.

Users can also register, log in, and manage their own shortened URLs using JWT authentication.

## Features

- User registration and login using JWT authentication.
- Secure password hashing with bcrypt.
- Public URL shortening without login.
- Authenticated URL shortening.
- Redirect short URLs to their original destinations.
- Get all URLs created by the logged-in user.
- Get a specific URL by its ID.
- Update and delete URLs.
- Track the number of clicks on each short URL.
- View URL analytics.
- URL expiry checking.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt
- **Other Packages:** dotenv, cors, crypto

## Project Structure

```text
url-shortener-api/
│
├── config/
│   └── connection.js
│
├── models/
│   ├── userModel.js
│   └── urlModel.js
│
├── controller/
│   ├── authController.js
│   ├── urlController.js
│   └── analyticsController.js
│
├── routes/
│   ├── authRoutes.js
│   ├── urlRoutes.js
│   └── analyticsRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── app.js
├── server.js
├── .env
├── .gitignore
└── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd url-shortener-api
```

### 2. Install dependencies

```bash
npm install
```

Required packages:

```bash
npm install express mongoose dotenv cors bcrypt jsonwebtoken
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
BASE_URL=http://localhost:8000
```

Replace the MongoDB connection string and JWT secret with your own values.

**Important:** Never upload your `.env` file or expose your database credentials and JWT secret on GitHub.

### 4. Start the server

```bash
node server.js
```

For development with Nodemon:

```bash
npx nodemon server.js
```

The server will run at:

```text
http://localhost:8000
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

**Register User**

`POST /api/auth/register`

Request Body:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "StrongPassword123"
}
```

**Login User**

`POST /api/auth/login`

Request Body:

```json
{
  "email": "alex@example.com",
  "password": "StrongPassword123"
}
```

### URL Management APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/url/public` | Create a public short URL | No |
| POST | `/api/url` | Create an authenticated short URL | Yes |
| GET | `/api/url` | Get all user URLs | Yes |
| GET | `/api/url/:id` | Get URL by ID | Yes |
| PUT | `/api/url/:id` | Update URL | Yes |
| DELETE | `/api/url/:id` | Delete URL | Yes |

**Create Public Short URL**

`POST /api/url/public`

Request Body:

```json
{
  "originalUrl": "https://www.google.com"
}
```

**Create Authenticated Short URL**

`POST /api/url`

Request
