# Taskflow: Full-Stack Authenticated To-Do Application

This project extends the original Express 5 and MongoDB task API with JWT authentication, per-user task authorization, and a React + Vite frontend.

## Features
- Account registration and login. Passwords are hashed with bcrypt.
- Two-hour JWT access tokens sent in the Authorization Bearer header.
- Protected dashboard and task API.
- Task ownership enforced in every read, update, and delete query.
- Create, view, edit, complete, delete, search, and filter tasks.
- Due dates, loading states, and request error messages.

## Structure
- `src/`: Express API, Mongoose models, auth middleware and routes.
- `frontend/`: React application and Vite configuration.
- `docs/assignment-report.md`: report draft and screenshot checklist.

## Setup
1. Install backend packages: `npm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Start MongoDB.
4. Run backend: `npm run dev`.
5. In another terminal: `cd frontend && npm install && npm run dev`.
6. Open http://localhost:5173. Vite proxies API requests to localhost:5000.

## API routes
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Bearer token |
| GET/POST | /api/tasks | Bearer token |
| GET/PUT/PATCH/DELETE | /api/tasks/:id | Bearer token |
| GET | /api/health | Public |

Task endpoints require `Authorization: Bearer <token>`. Queries include the authenticated user's ID, preventing users from accessing another account's tasks by changing an object ID.

## Token handling
The access token is held in React state, not localStorage. This avoids persistent browser storage, but refreshing the page signs the user out. A production version could add a refresh-token flow using a Secure, HttpOnly, SameSite cookie.

## Configuration
See `.env.example`. Never commit the real `.env` file or credentials.
