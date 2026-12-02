<div align="center">

# TaskFlow

**A full-stack Kanban project & task management workspace built with React 19, TypeScript, Express 5, and MongoDB.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-taskflow--inky--theta.vercel.app-7c3aed?style=for-the-badge&logo=vercel&logoColor=white)](https://taskflow-inky-theta.vercel.app/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

[Live Demo](https://taskflow-inky-theta.vercel.app/) · [Architecture](#architecture) · [Quick Start](#quick-start) · [API Reference](#api-reference)

</div>

---

## Quick Demo (No Signup Needed)

Open the **[Live Demo](https://taskflow-inky-theta.vercel.app/)** and click **`Try demo account`** on the login screen to sign in with a pre-seeded workspace (**`Product Launch Q2`** — 10 tasks across *To Do*, *In Progress*, and *Done*):

| Credential | Value |
|---|---|
| **Email** | `demo@taskflow.app` |
| **Password** | `DemoPass123!` |

> Running locally? Run `npm run seed` to provision the exact same demo account and sample data in your own MongoDB instance.

---

## What It Does

| Area | Capabilities |
|---|---|
| **Kanban Workflow** | Drag-and-drop across **To Do**, **In Progress**, and **Done** (`@hello-pangea/dnd`), collapsible columns, search & priority filters, bulk move/delete toolbar, quick status menu, and CSV export |
| **Task Workspace** | Modal with inline title/description editing, status & priority selectors, subtask checklists with live progress bar, task comments, and an activity audit timeline |
| **Analytics Dashboard** | Summary KPI cards, completion progress bar, status donut chart & per-project stacked bar chart (`recharts`), powered by MongoDB aggregation pipelines |
| **Calendar View** | Monthly deadline grid highlighting overdue, due-today, and completed tasks, plus click-a-day task creation |
| **Command Palette** | Global `Ctrl+K` / `⌘+K` quick-jump search across pages and projects with full keyboard navigation |
| **Account & Preferences** | In-app notification bell, Light/Dark/System theme persistence, profile editing & base64 avatar upload, and JSON/CSV settings export |

---

## Engineering Highlights

1. **Optimistic UI with Automatic Rollback:** Kanban column moves and task updates in [`ProjectDetail.tsx`](frontend/src/pages/ProjectDetail.tsx) immediately update the TanStack Query cache via `onMutate` and restore the previous snapshot on failure.
2. **Dual-Mode Serverless & Local Express Server:** [`api/index.ts`](api/index.ts) and [`backend/src/server.ts`](backend/src/server.ts) share one Express app — running as a local Node server in development and as a Vercel serverless function in production with cached MongoDB connections ([`db.ts`](backend/src/config/db.ts)) to survive cold starts.
3. **Database-Level Analytics Aggregations:** [`analyticsController.ts`](backend/src/controllers/analyticsController.ts) calculates status counts, overdue items, high-priority tasks, per-project completion rates, and 12-week productivity metrics inside MongoDB `$group` / `$lookup` pipelines rather than loading all documents into memory.
4. **Security & Auth Flow:** Passwords hashed with `bcryptjs` (12 salt rounds), stateless JWT access tokens + persisted refresh tokens, SHA-256 hashed password-reset tokens with 1-hour expiry, and schema validation via `express-validator` + centralized `ApiError` middleware.
5. **Performance & Resilience:** Route-level code splitting (`React.lazy` + `Suspense`), skeleton loading states, and a root `ErrorBoundary` for graceful failure recovery.

---

## Architecture

```mermaid
flowchart LR
    Client["React 19 SPA · Vite · React Query"]
    Vercel["Vercel Edge · /api/* Rewrites"]
    API["Express 5 REST API · JWT & Validation"]
    DB[("MongoDB Atlas · Mongoose 8")]

    Client -->|"HTTPS / JSON + Bearer JWT"| Vercel
    Vercel --> API
    API -->|"Cached Connection + Aggregations"| DB
```

### Project Layout

```text
taskflow/
├── api/index.ts                  # Vercel serverless function entry point
├── backend/
│   ├── src/
│   │   ├── config/               # Env config & cached Mongoose connection
│   │   ├── controllers/          # Auth, Project, Task, Subtask, Comment, User, Analytics
│   │   ├── middleware/           # JWT guard, role guard, express-validator, error handler
│   │   ├── models/               # User, Project, Task, Subtask, Comment, Notification
│   │   ├── routes/               # Modular Express 5 route definitions
│   │   ├── services/             # JWT signing/verification & notification service
│   │   ├── seed.ts               # Idempotent CLI seeder (demo user + project + 10 tasks)
│   │   └── server.ts             # Express app & conditional local HTTP server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/           # Navbar, Sidebar, CommandPalette, TaskModal, ErrorBoundary, ui/
│   │   ├── context/              # AuthContext, ThemeContext, NotificationContext
│   │   ├── pages/                # Login, Register, Forgot/ResetPassword, ProjectList,
│   │   │                         # ProjectDetail, Dashboard, CalendarView, Settings
│   │   ├── App.tsx               # Lazy-loaded routes & auth guard
│   │   └── config.ts             # Environment-aware API base URL
│   ├── Dockerfile                # Multi-stage Nginx static container
│   └── nginx.conf
├── docker-compose.yml
├── vercel.json
└── package.json                  # Workspace scripts (dev, install:all, seed, build)
```

---

## Tech Stack

| Category | Stack |
|---|---|
| **Frontend** | React 19, TypeScript 6, Vite 8, Tailwind CSS v3, React Router v7 |
| **Data & State** | TanStack React Query v5, Axios, React Context API |
| **UI & Visualization** | `@hello-pangea/dnd`, Recharts, Lucide React, Sonner, `date-fns` |
| **Backend** | Node.js, Express 5, TypeScript 5.8, `express-validator` |
| **Database & Auth** | MongoDB Atlas, Mongoose 8, `jsonwebtoken`, `bcryptjs` |
| **Infrastructure** | Vercel (Static SPA + Serverless Functions), Docker + Nginx |

---

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/Sandip4083/taskflow.git
cd taskflow
npm run install:all
```

### 2. Configure Environment

**`backend/.env`**
```env
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/taskflow
JWT_SECRET=your-access-token-secret
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**`frontend/.env`**
```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 3. Seed Demo Data & Run

```bash
npm run seed   # Creates demo@taskflow.app + sample project with 10 tasks
npm run dev    # Starts backend (:4000) and frontend (:5173) concurrently
```

### Useful Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run backend and frontend dev servers concurrently |
| `npm run seed` | Seed (or reset) the demo account, project, and 10 sample tasks |
| `npm run build` | Build backend + frontend and output static bundle to `build-output/` |
| `npm run lint --prefix frontend` | Run ESLint across the frontend codebase |
| `docker compose up --build` | Serve the frontend SPA on port `3000` via Nginx |

---

## API Reference

All endpoints are prefixed with `/api`. Protected endpoints require `Authorization: Bearer <token>`.

<details>
<summary><strong>Auth — <code>/api/auth</code></strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new account | Public |
| `POST` | `/api/auth/login` | Sign in and receive access + refresh tokens | Public |
| `POST` | `/api/auth/refresh` | Rotate access & refresh tokens | Public |
| `POST` | `/api/auth/logout` | Invalidate stored refresh token | Required |
| `GET` | `/api/auth/me` | Fetch authenticated user | Required |
| `POST` | `/api/auth/forgot-password` | Generate 1-hour SHA-256 password reset token | Public |
| `POST` | `/api/auth/reset-password/:token` | Reset password with token | Public |

</details>

<details>
<summary><strong>Projects — <code>/api/projects</code></strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/projects` | List owned & shared projects | Required |
| `POST` | `/api/projects` | Create project | Required |
| `GET` | `/api/projects/:id` | Get project + tasks | Required (owner/member) |
| `PATCH` | `/api/projects/:id` | Update project details | Required (owner) |
| `DELETE` | `/api/projects/:id` | Delete project & tasks | Required (owner) |
| `POST` | `/api/projects/:id/members` | Add project member | Required (owner) |
| `DELETE` | `/api/projects/:id/members/:userId` | Remove project member | Required (owner) |

</details>

<details>
<summary><strong>Tasks, Subtasks & Comments</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/projects/:id/tasks` | Filter/search/sort tasks in project | Required |
| `POST` | `/api/projects/:id/tasks` | Create task | Required |
| `GET` | `/api/tasks/:id` | Get task with activity log | Required |
| `PATCH` | `/api/tasks/:id` | Update task fields & record activity | Required |
| `DELETE` | `/api/tasks/:id` | Delete task | Required |
| `GET` | `/api/tasks/:taskId/subtasks` | List subtasks | Required |
| `POST` | `/api/tasks/:taskId/subtasks` | Add subtask | Required |
| `PATCH` | `/api/subtasks/:subtaskId/toggle` | Toggle subtask state | Required |
| `DELETE` | `/api/subtasks/:subtaskId` | Delete subtask | Required |
| `GET` | `/api/tasks/:taskId/comments` | List comments | Required |
| `POST` | `/api/tasks/:taskId/comments` | Add comment & notify assignee | Required |
| `DELETE` | `/api/comments/:commentId` | Delete comment | Required (author/admin) |

</details>

<details>
<summary><strong>Analytics, Users & Health</strong></summary>

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/analytics/overview` | Status counts, overdue count & per-project progress | Required |
| `GET` | `/api/analytics/productivity` | Weekly completed tasks (last 12 weeks) | Required |
| `GET` | `/api/users` | List workspace users | Required |
| `PATCH` | `/api/users/profile` | Update display name | Required |
| `PATCH` | `/api/users/avatar` | Upload base64 avatar (max 2 MB) | Required |
| `GET` | `/api/notifications` | Fetch notifications & unread count | Required |
| `PATCH` | `/api/notifications/:id/read` | Mark notification as read | Required |
| `PATCH` | `/api/notifications/read-all` | Mark all notifications as read | Required |
| `GET` | `/api/health` | Service & environment readiness check | Public |

</details>

---

## Roadmap

- Persistent intra-column task ordering (`order` field on `Task` model)
- Automatic silent JWT refresh interceptor on the frontend
- Real-time board updates (expanding [`socketHandler.ts`](backend/src/socket/socketHandler.ts)) & SMTP email delivery for password resets

---

<div align="center">

Built by **[Sandip](https://github.com/Sandip4083)** · MIT License

</div>
