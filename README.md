<div align="center">

# TaskFlow

**Full-stack Kanban project & task management workspace built with React 19, TypeScript, Express 5, and MongoDB.**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://taskflow-inky-theta.vercel.app/)

**[Live Demo](https://taskflow-inky-theta.vercel.app/)** · **[API Reference](#-api-reference)** · **[Local Setup](#-local-setup)**

</div>

---

## Try It Instantly

Click **Try demo account** on the [Live Demo](https://taskflow-inky-theta.vercel.app/) login page (or seed locally with `npm run seed`) to sign in immediately with a pre-populated workspace (`Product Launch Q2` with 10 tasks across **To Do**, **In Progress**, and **Done**):

| Field | Value |
|---|---|
| **Email** | `demo@taskflow.app` |
| **Password** | `DemoPass123!` |

---

## Engineering Highlights

- **Optimistic Kanban Mutations with Rollback:** Drag-and-drop status transitions, task updates, and deletions update the TanStack Query cache immediately and automatically roll back on API errors.
- **Serverless-Compatible Express Backend:** Configured in [`api/index.ts`](api/index.ts) and [`backend/src/server.ts`](backend/src/server.ts) to run both as a traditional Node server locally and as a Vercel serverless function with connection caching in [`backend/src/config/db.ts`](backend/src/config/db.ts).
- **MongoDB Aggregation Analytics:** [`analyticsController.ts`](backend/src/controllers/analyticsController.ts) computes per-status totals, overdue counts, high-priority metrics, and per-project completion percentages in database aggregation pipelines.
- **Authentication & Password Recovery:** Stateless JWT access tokens (`15m`), persisted refresh tokens (`7d`), `bcryptjs` (12 salt rounds) password hashing, and SHA-256 hashed reset tokens with 1-hour expiry.
- **Code-Split SPA Architecture:** Lazy-loaded route bundles via `React.lazy` + `Suspense`, global `ErrorBoundary`, keyboard-driven `Ctrl+K` command palette, and responsive layouts from mobile (`375px`) to desktop.

---

## Key Features

- **Kanban Board ([`ProjectDetail.tsx`](frontend/src/pages/ProjectDetail.tsx)):** Drag-and-drop across *To Do*, *In Progress*, and *Done* (`@hello-pangea/dnd`), search & priority filters, collapsible columns, bulk select/move/delete toolbar, quick status menu, and CSV export.
- **Task Detail Modal ([`TaskModal.tsx`](frontend/src/components/TaskModal.tsx)):** Inline editing for title and description, status/priority switching, interactive subtask checklists with progress bar, task comments, and an expandable activity timeline.
- **Analytics Dashboard ([`Dashboard.tsx`](frontend/src/pages/Dashboard.tsx)):** Task summary cards, completion progress bar, status distribution donut chart, stacked per-project progress bar chart (`recharts`), and recent activity feed.
- **Calendar View ([`CalendarView.tsx`](frontend/src/pages/CalendarView.tsx)):** Monthly deadline grid with overdue/upcoming visual indicators, priority markers, quick modal inspection, and click-a-day task creation.
- **Global Command Palette ([`CommandPalette.tsx`](frontend/src/components/CommandPalette.tsx)):** Press `Ctrl+K` / `⌘+K` to jump across pages and projects with keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).
- **Notifications & Settings ([`Navbar.tsx`](frontend/src/components/layout/Navbar.tsx), [`Settings.tsx`](frontend/src/pages/Settings.tsx)):** In-app notification bell with unread badges and mark-as-read actions, profile name & base64 avatar upload, Light/Dark/System theme switching, and JSON/CSV settings export.
- **Database Seeder ([`backend/src/seed.ts`](backend/src/seed.ts)):** Idempotent CLI seeder (`npm run seed`) that provisions the demo user, sample project, and 10 realistic tasks.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v3, React Router v7 |
| **State & Data** | TanStack React Query v5, Axios, React Context |
| **UI & Charts** | `@hello-pangea/dnd`, Recharts, Lucide React, Sonner, `date-fns` |
| **Backend** | Node.js, Express 5, TypeScript, `express-validator` |
| **Database & Auth** | MongoDB Atlas, Mongoose 8, JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Deployment** | Vercel (Static SPA + Serverless API), Docker & Nginx (`frontend/Dockerfile`) |

---

## Architecture

```text
taskflow/
├── api/
│   └── index.ts                  # Vercel serverless entry delegating /api/* to Express
├── backend/
│   ├── src/
│   │   ├── config/               # Environment loader & cached MongoDB connection
│   │   ├── controllers/          # Auth, Project, Task, Subtask, Comment, User, Analytics
│   │   ├── middleware/           # JWT auth, role guard, validation, central error handler
│   │   ├── models/               # User, Project, Task, Subtask, Comment, Notification
│   │   ├── routes/               # Express v5 REST routers
│   │   ├── services/             # JWT helpers & notification creation
│   │   ├── utils/                # ApiError & asyncHandler
│   │   ├── seed.ts               # Idempotent demo user, project & 10-task seeder
│   │   └── server.ts             # Express app configuration & local listener
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/           # Responsive Navbar (notifications) & Sidebar
│   │   │   ├── ui/               # Avatar, Badge, Button, Card, Input
│   │   │   ├── CommandPalette.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── TaskModal.tsx
│   │   ├── context/              # AuthContext, ThemeContext, NotificationContext
│   │   ├── lib/                  # React Query client & className utils
│   │   ├── pages/                # Login, Register, Forgot/ResetPassword, ProjectList,
│   │   │                         # ProjectDetail, Dashboard, CalendarView, Settings
│   │   ├── App.tsx               # Lazy-loaded routes & protected layout shell
│   │   └── config.ts             # Environment-aware API base URL
│   ├── Dockerfile                # Multi-stage Nginx production container
│   └── nginx.conf
├── docker-compose.yml
├── vercel.json
└── package.json                  # Workspace scripts (dev, install:all, seed, build)
```

---

## Local Setup

### Prerequisites
- **Node.js** v18+ (tested with v22)
- **MongoDB** (MongoDB Atlas URI or local `mongod`)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Sandip4083/taskflow.git
cd taskflow
npm run install:all
```

### 2. Configure Environment Variables

Create **`backend/.env`**:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/taskflow
JWT_SECRET=your-access-token-secret
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create **`frontend/.env`**:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 3. Seed Demo Data & Start Development Servers

```bash
# Seed demo user (demo@taskflow.app / DemoPass123!), 1 project, and 10 tasks
npm run seed

# Start backend (http://localhost:4000) and frontend (http://localhost:5173)
npm run dev
```

---

## API Reference

All routes are mounted under `/api`. Protected routes require `Authorization: Bearer <token>`.

<details>
<summary><strong>Authentication (<code>/api/auth</code>)</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Authenticate user & issue tokens | Public |
| `POST` | `/api/auth/refresh` | Rotate access & refresh tokens | Public |
| `POST` | `/api/auth/logout` | Clear stored refresh token | Required |
| `GET` | `/api/auth/me` | Get current user profile | Required |
| `POST` | `/api/auth/forgot-password` | Generate password reset token | Public |
| `POST` | `/api/auth/reset-password/:token` | Reset password using token | Public |

</details>

<details>
<summary><strong>Projects (<code>/api/projects</code>)</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/projects` | List projects owned by or shared with user | Required |
| `POST` | `/api/projects` | Create a new project | Required |
| `GET` | `/api/projects/:id` | Get project details & tasks | Required (owner/member) |
| `PATCH` | `/api/projects/:id` | Update project name/description | Required (owner) |
| `DELETE` | `/api/projects/:id` | Delete project & its tasks | Required (owner) |
| `POST` | `/api/projects/:id/members` | Add member to project | Required (owner) |
| `DELETE` | `/api/projects/:id/members/:userId` | Remove member from project | Required (owner) |

</details>

<details>
<summary><strong>Tasks, Subtasks & Comments</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/projects/:id/tasks` | List/filter/sort project tasks | Required |
| `POST` | `/api/projects/:id/tasks` | Create a task inside a project | Required |
| `GET` | `/api/tasks/:id` | Get task with activity log | Required |
| `PATCH` | `/api/tasks/:id` | Update task fields & log activity | Required |
| `DELETE` | `/api/tasks/:id` | Delete task | Required |
| `GET` | `/api/tasks/:taskId/subtasks` | List task subtasks | Required |
| `POST` | `/api/tasks/:taskId/subtasks` | Add subtask | Required |
| `PATCH` | `/api/subtasks/:subtaskId/toggle` | Toggle subtask completion | Required |
| `DELETE` | `/api/subtasks/:subtaskId` | Delete subtask | Required |
| `GET` | `/api/tasks/:taskId/comments` | List task comments | Required |
| `POST` | `/api/tasks/:taskId/comments` | Add comment & notify assignee | Required |
| `DELETE` | `/api/comments/:commentId` | Delete comment | Required (author/admin) |

</details>

<details>
<summary><strong>Analytics, Users & Notifications</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/analytics/overview` | Task status breakdown, overdue count & project progress | Required |
| `GET` | `/api/analytics/productivity` | Weekly completed task counts (last 12 weeks) | Required |
| `GET` | `/api/users` | List workspace users | Required |
| `PATCH` | `/api/users/profile` | Update user display name | Required |
| `PATCH` | `/api/users/avatar` | Upload base64 profile avatar (up to 2 MB) | Required |
| `GET` | `/api/notifications` | Fetch notifications & unread count | Required |
| `PATCH` | `/api/notifications/:id/read` | Mark single notification as read | Required |
| `PATCH` | `/api/notifications/read-all` | Mark all notifications as read | Required |
| `GET` | `/api/health` | Serverless health & config status check | Public |

</details>

---

## Deployment

- **Vercel:** Configured via [`vercel.json`](vercel.json) — builds the React frontend to `build-output/` and routes `/api/*` requests to the [`api/index.ts`](api/index.ts) serverless Express handler.
- **Docker (Frontend):** Run `docker compose up --build` using [`docker-compose.yml`](docker-compose.yml) and [`frontend/Dockerfile`](frontend/Dockerfile) to serve the compiled SPA on port `3000` via Nginx.

---

## Author & License

Built by **[Sandip](https://github.com/Sandip4083)** · Licensed under the **MIT License**.
