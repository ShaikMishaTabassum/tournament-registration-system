#  Tournament Registration & Leaderboard System

A secure RESTful API built with **Node.js, Express.js, Prisma ORM, and PostgreSQL** for managing tournaments, player registrations, authentication, score submissions, and real-time leaderboards.

The system supports role-based authorization, JWT authentication, tournament registration, player ranking, and leaderboard generation.

---

##  Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Role-Based Access Control (ADMIN / PLAYER)

### Player Management
- Create Player
- View All Players

### Tournament Management
- Create Tournament
- View All Tournaments
- View Tournament by ID
- Update Tournament
- Delete Tournament

### Registration System
- Register Player for Tournament
- Prevent Duplicate Registrations
- Retrieve Tournament Participants

### Score Management
- Submit Player Scores
- Update Scores
- Delete Scores
- View All Scores
- View Individual Score

### Leaderboard
- Tournament Leaderboard
- Player Rank inside Tournament
- Scores sorted automatically in descending order

### Error Handling
- Global Error Handler
- Custom API Errors
- Validation Checks
- Authentication Middleware
- Authorization Middleware

---

#  Tech Stack

## Backend

- Node.js
- Express.js

## Database

- PostgreSQL
- Prisma ORM

## Authentication

- JWT (JSON Web Token)
- bcrypt

## Logging

- Pino

---

#  Project Structure

```
src
│
├── config
│   ├── db.js
│   └── env.js
│
├── controllers
│
├── middleware
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   ├── errorHandler.js
│   └── notFound.js
│
├── routes
│
├── services
│
├── utils
│
├── validators
│
├── app.js
└── server.js

prisma
│
├── migrations
└── schema.prisma
```

---

#  Installation

Clone the repository

```bash
git clone https://github.com/ShaikMishaTabassum/tournament-registration-system.git
```

Move into the project

```bash
cd tournament-registration-system
```

Install dependencies

```bash
npm install
```

---

#  Environment Variables

Create a `.env` file in the project root.

Example:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/tournament_db"

JWT_SECRET=your_secret_key

PORT=3000
```

---

# 🗄 Database Setup

Generate Prisma Client

```bash
npx prisma generate
```

Run database migrations

```bash
npx prisma migrate dev
```

(Optional) Open Prisma Studio

```bash
npx prisma studio
```

---

#  Running the Application

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Server runs at

```
http://localhost:3000
```

---

#  API Endpoints

## Authentication

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

---

## Players

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /api/players | Public |
| GET | /api/players | Public |

---

## Tournaments

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /api/tournaments | ADMIN |
| GET | /api/tournaments | Public |
| GET | /api/tournaments/:id | Public |
| PUT | /api/tournaments/:id | ADMIN |
| DELETE | /api/tournaments/:id | ADMIN |
| GET | /api/tournaments/:id/players | Public |
| GET | /api/tournaments/:id/leaderboard | Public |
| GET | /api/tournaments/:id/rank/:playerId | Public |

---

## Registrations

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /api/registrations | Authenticated |
| GET | /api/registrations | Authenticated |

---

## Scores

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /api/scores | ADMIN |
| GET | /api/scores | Public |
| GET | /api/scores/:id | Public |
| PUT | /api/scores/:id | ADMIN |
| DELETE | /api/scores/:id | ADMIN |

---

#  Authentication

Protected routes require a JWT token.

Example header

```
Authorization: Bearer <JWT_TOKEN>
```

---

#  Sample Workflow

1. Register a new user
2. Login to receive JWT token
3. Create Players
4. Create Tournament
5. Register Players
6. Submit Scores
7. View Leaderboard
8. Check Player Rank

---

#  Database Schema

The project contains the following models:

- User
- Player
- Tournament
- Registration
- Score

Relationships are managed using Prisma ORM with proper foreign key constraints and cascading deletes.

---

#  Validation & Security

- JWT Authentication
- Password Hashing
- Duplicate Registration Prevention
- Duplicate Score Prevention
- Role-Based Authorization
- Input Validation
- Global Error Handling

---

#  Future Improvements

- Swagger/OpenAPI Documentation
- Pagination
- Search & Filtering
- Docker Support
- Unit & Integration Testing
- Rate Limiting
- Refresh Tokens
- Tournament Scheduling
- Email Notifications
- Redis Caching

---

#  Author

**Shaik Misha Tabassum**

GitHub:
https://github.com/ShaikMishaTabassum

LinkedIn:
https://www.linkedin.com/in/shaik-misha-tabassum-988140275/

---
