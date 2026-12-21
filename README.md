# Daymark Task Manager

A full-stack task management application built from the existing Express and MongoDB REST API. It includes a React frontend, JWT authentication, and per-user task ownership.

## Structure
- `src/`: Express API, MongoDB models, authentication middleware, routes and utilities.
- `frontend/`: React + Vite single-page application.
- `.env.example`: environment variable template.
- `REPORT.md`: assignment report draft and screenshot checklist.

## Requirements
Node.js 18+, npm, and MongoDB Community Server or MongoDB Atlas.

## Backend setup
From the repository root run `npm install`. Copy `.env.example` to `.env` and set a private JWT secret. PowerShell: `Copy-Item .env.example .env`. Generate a secret using `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Set `MONGODB_URI` to your MongoDB connection string, start MongoDB, then run `npm run dev`. The API is at http://localhost:5000; health check: http://localhost:5000/api/health.

## Frontend setup
In a second terminal run `cd frontend`, `npm install`, and `npm run dev`. Open the Vite URL, normally http://localhost:5173. If needed, create `frontend/.env` containing `VITE_API_URL=http://localhost:5000/api`.

The frontend sends JWTs in the `Authorization: Bearer` header. The access token is held only in React memory, not localStorage. Refreshing the page signs the user out; this avoids persistent JavaScript-readable tokens in this assignment.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Sign in and receive JWT |
| GET | `/api/auth/me` | Bearer | Read current account |
| GET | `/api/tasks` | Bearer | List own tasks |
| POST | `/api/tasks` | Bearer | Create task |
| GET | `/api/tasks/:id` | Bearer | Read owned task |
| PUT | `/api/tasks/:id` | Bearer | Replace editable fields |
| PATCH | `/api/tasks/:id` | Bearer | Update selected fields |
| DELETE | `/api/tasks/:id` | Bearer | Delete owned task |

Every task query includes the authenticated user's ID. Users cannot access another account's task by guessing its MongoDB ID. Mongoose creates the database and collections when the first user or task is inserted. Existing unowned task records from the earlier API are intentionally not exposed to new accounts.

## Tests
Run `npm test` at the repository root. Unit tests cover JWT signing, tampering, and expiration. They do not replace end-to-end tests against a running MongoDB instance. Complete the manual test checklist in REPORT.md before submitting.

## Security
Passwords are hashed with scrypt. JWTs use HMAC-SHA256 and expire after one hour. Keep `.env` private, use HTTPS and a strong unique secret in production, and add rate limiting, password recovery, and monitoring before public deployment.

## Report
See [REPORT.md](./REPORT.md). Replace screenshot placeholders with genuine screenshots from your running application and record observed test results before submission.
