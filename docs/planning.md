# TaskFlow — Planning Document

## 1. Problem Statement

Individuals and small teams routinely juggle work across sticky notes, chat messages,
and memory. Things slip through the cracks: deadlines are missed, priorities are unclear,
and there is no single place to see "what do I need to do, and what is most urgent?"

**TaskFlow** solves this by providing a focused, personal task-management application where
a user can register, securely log in, and manage their tasks with clear statuses,
priorities, and due dates — all from a clean dashboard.

## 2. Application Overview

TaskFlow is a full-stack **MERN** (MongoDB, Express, React, Node.js) web application.

- Each user has a private account secured with hashed passwords and JWT authentication.
- Authenticated users can create, read, update, and delete tasks that belong only to them.
- Tasks carry a **status** (To Do / In Progress / Done), a **priority** (Low / Medium / High),
  an optional **description**, and an optional **due date**.
- A dashboard surfaces summary statistics and lets users filter and search their tasks.

The goal is intentionally *not* maximum complexity — it is a small, complete, real-world
app that demonstrates sound architecture, clean code, and a smooth user experience.

## 3. Features List

### Core (MVP)
- [x] User registration with hashed passwords (bcrypt)
- [x] User login issuing a JWT
- [x] Protected API routes (auth middleware)
- [x] Create a task
- [x] List the logged-in user's tasks
- [x] Update a task (title, description, status, priority, due date)
- [x] Delete a task
- [x] Task status workflow: To Do → In Progress → Done

### Enhanced
- [x] Priority levels (Low / Medium / High) with visual indicators
- [x] Due dates with "overdue" highlighting
- [x] Filter tasks by status and priority
- [x] Search tasks by title
- [x] Dashboard summary cards (total, completed, in progress, overdue)
- [x] Responsive, modern UI (Tailwind CSS)

### Possible future work
- [ ] Task sorting and drag-and-drop ordering
- [ ] Labels/tags and projects
- [ ] Shared/collaborative task lists
- [ ] Email reminders for due dates

## 4. Technical Architecture

```
┌─────────────────────┐        HTTPS / JSON        ┌──────────────────────┐
│   React (Vite) SPA  │  ───────────────────────▶  │   Express REST API   │
│   - Auth context    │  ◀───────────────────────  │   - JWT auth         │
│   - Dashboard       │        Bearer token        │   - Controllers      │
│   - Tailwind UI     │                            │   - Mongoose models  │
└─────────────────────┘                            └──────────┬───────────┘
                                                              │
                                                              ▼
                                                   ┌──────────────────────┐
                                                   │      MongoDB         │
                                                   │   users, tasks       │
                                                   └──────────────────────┘
```

### Stack
| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, React Router, Tailwind CSS, Axios |
| Backend   | Node.js, Express                    |
| Database  | MongoDB with Mongoose ODM           |
| Auth      | JWT (jsonwebtoken) + bcryptjs       |

### Project structure
```
taskflow/
├── client/        # React + Vite single-page app
├── server/        # Express REST API
├── docs/          # Planning, AI journal, progress log, reflection
└── README.md
```

### API design (REST)
| Method | Endpoint              | Auth | Description              |
|--------|-----------------------|------|--------------------------|
| POST   | /api/auth/register    | No   | Create account           |
| POST   | /api/auth/login       | No   | Log in, returns JWT      |
| GET    | /api/auth/me          | Yes  | Current user profile     |
| GET    | /api/tasks            | Yes  | List user's tasks        |
| POST   | /api/tasks            | Yes  | Create a task            |
| GET    | /api/tasks/:id        | Yes  | Get one task             |
| PUT    | /api/tasks/:id        | Yes  | Update a task            |
| DELETE | /api/tasks/:id        | Yes  | Delete a task            |

## 5. Database Design

### `users` collection
| Field      | Type     | Notes                          |
|------------|----------|--------------------------------|
| _id        | ObjectId | Primary key                    |
| name       | String   | Required                       |
| email      | String   | Required, unique, lowercased   |
| password   | String   | Required, bcrypt hash          |
| createdAt  | Date     | Auto (timestamps)              |
| updatedAt  | Date     | Auto (timestamps)              |

### `tasks` collection
| Field       | Type     | Notes                                        |
|-------------|----------|----------------------------------------------|
| _id         | ObjectId | Primary key                                  |
| user        | ObjectId | Ref → users (owner). Indexed.                |
| title       | String   | Required                                     |
| description | String   | Optional                                     |
| status      | String   | enum: todo \| in-progress \| done            |
| priority    | String   | enum: low \| medium \| high                  |
| dueDate     | Date     | Optional                                     |
| createdAt   | Date     | Auto (timestamps)                            |
| updatedAt   | Date     | Auto (timestamps)                            |

**Relationship:** one User has many Tasks (1‑to‑many via `task.user`).

## 6. Development Milestones

1. **Planning** — commit this document.
2. **Backend foundation** — Express server, config, health check.
3. **Data layer** — MongoDB connection, User & Task models.
4. **Authentication** — register/login, JWT issuance, auth middleware.
5. **Task API** — full CRUD scoped to the authenticated user.
6. **Frontend foundation** — Vite + React + Tailwind, routing, API client.
7. **Auth UI** — login & register pages, auth context, protected routes.
8. **Dashboard UI** — task list, create/edit, filters, search, stats.
9. **Documentation** — AI journal, progress log, reflection, README.
10. **Verification** — run locally end-to-end and polish.
