# Collaborative To-Do List REST API

MongoDB-backed REST API using Node.js, Express 5, and Mongoose.

## Requirements
- Node.js 18 or newer, npm, MongoDB local service or MongoDB Atlas, and Postman.

## Install and configure
Run `npm install` in this directory. Copy `.env.example` to `.env`. For local MongoDB use:
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/collaborative_todo
NODE_ENV=development
```
For Atlas, replace the URI with your Atlas connection string. Never commit `.env` or database credentials.

## Run
Development: `npm run dev`
Normal start: `npm start`
The API listens at `http://localhost:5000` after MongoDB connects.
Health check: `GET http://localhost:5000/api/health`

## Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?completed=true` | List completed tasks |
| GET | `/api/tasks?completed=false` | List incomplete tasks |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Replace editable task fields |
| PATCH | `/api/tasks/:id` | Partially update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Example JSON
```
{
  "title": "Complete API assignment",
  "description": "Implement and test the REST endpoints",
  "isCompleted": false,
  "dueDate": "2027-01-20T10:00:00.000Z"
}
```
Title is required, trimmed, and limited to 100 characters. Description is optional. Completion defaults to false; dueDate defaults to null. MongoDB generates `_id`; Mongoose timestamps generate `createdAt` and `updatedAt`.

## Postman
Import `postman/Collaborative_Todo_API.postman_collection.json`. Send **Create task** first. Its test script saves the returned ID into the collection variable `taskId`.

## Structure
`server.js` starts the app; `src/app.js` configures Express; `src/config/database.js` connects MongoDB; `src/models/Task.js` defines the schema; `src/routes/taskRoutes.js` contains CRUD routes; `src/middleware/` contains ID validation and error handlers.

## Scope and security
This assignment implementation demonstrates the requested API and persistence. It does not include user accounts, authentication, authorization, workspace membership, rate limiting, or deployment hardening. These are necessary additions before offering a public multi-user collaborative service.
