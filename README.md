# TaskFlow

A small, focused task manager built on the MERN stack. Sign up, log in, and keep
your work organized with statuses, priorities, due dates, search, and filters — all
from a clean dashboard.

![Stack](https://img.shields.io/badge/stack-MERN-2ea44f) ![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- Email/password accounts with hashed passwords and JWT auth
- Personal task lists — you only ever see your own tasks
- Create / edit / delete tasks
- Status workflow: To Do → In Progress → Done (click the status pill to advance)
- Priorities (Low / Medium / High) and optional due dates
- Overdue highlighting
- Search by title, filter by status and priority
- Dashboard summary (total, in progress, completed, overdue)
- Responsive UI built with Tailwind CSS

## Tech stack

- **Frontend:** React 18, Vite, React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Auth:** JWT + bcryptjs

## Project structure

```
taskflow/
├── client/   React + Vite single-page app
├── server/   Express REST API
├── docs/     Planning, AI journal, progress log, reflection
└── README.md
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- A MongoDB database. Either:
  - Local MongoDB running on `mongodb://127.0.0.1:27017`, or
  - A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (connection string)

### 1. Backend

```bash
cd server
npm install
cp .env.example .env     # Windows: copy .env.example .env
# edit .env and set MONGODB_URI + JWT_SECRET
npm run dev              # starts API on http://localhost:5000
```

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # starts the app on http://localhost:5173
```

Open http://localhost:5173, create an account, and start adding tasks.

### Run both together (optional)

From the project root:

```bash
npm install
npm run dev
```

This uses `concurrently` to start the API and the client at once. (You still need
to create the two `.env` files first.)

## Environment variables

**server/.env**

| Variable        | Description                          | Example                                   |
|-----------------|--------------------------------------|-------------------------------------------|
| `PORT`          | API port                             | `5000`                                    |
| `MONGODB_URI`   | MongoDB connection string            | `mongodb://127.0.0.1:27017/taskflow`      |
| `JWT_SECRET`    | Secret used to sign tokens           | a long random string                      |
| `JWT_EXPIRES_IN`| Token lifetime                       | `7d`                                      |
| `CLIENT_ORIGIN` | Allowed CORS origin (the frontend)   | `http://localhost:5173`                   |

**client/.env**

| Variable       | Description            | Example                       |
|----------------|------------------------|-------------------------------|
| `VITE_API_URL` | Base URL of the API    | `http://localhost:5000/api`   |

## API reference

| Method | Endpoint             | Auth | Description           |
|--------|----------------------|------|-----------------------|
| POST   | `/api/auth/register` | No   | Create an account     |
| POST   | `/api/auth/login`    | No   | Log in (returns JWT)  |
| GET    | `/api/auth/me`       | Yes  | Current user          |
| GET    | `/api/tasks`         | Yes  | List tasks (supports `?status=`, `?priority=`, `?search=`) |
| POST   | `/api/tasks`         | Yes  | Create a task         |
| GET    | `/api/tasks/:id`     | Yes  | Get one task          |
| PUT    | `/api/tasks/:id`     | Yes  | Update a task         |
| DELETE | `/api/tasks/:id`     | Yes  | Delete a task         |

## Deployment notes

- The frontend (`client`) builds to static files with `npm run build` and can be
  hosted on Vercel, Netlify, or any static host. Set `VITE_API_URL` to your
  deployed API URL.
- The backend (`server`) runs on any Node host (Render, Railway, Fly.io). Set the
  environment variables there and point `MONGODB_URI` at a managed MongoDB
  (Atlas works well).

## License

MIT
