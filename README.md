# Todo Mini Jira

A full-stack project and issue tracking web application inspired by Jira, built with React, TypeScript, TanStack Router, Ant Design, Express, and MongoDB.

## Features

- **Authentication & OTP Verification**: Sign up, sign in, email OTP verification, forgot-password recovery via OTP, and authenticated password updates.
- **Kanban Board (`/`)**: Filter issues by project and sprint, search issues, create/edit/delete tickets, and move issues across `To Do`, `In Progress`, `In Review`, and `Done` columns.
- **Issues & Ticket Details (`/issues`, `/ticketdetails/$id`)**: Browse all issues in a list view and open individual tickets to view metadata, edit details, and post comments.
- **Dashboard & Timeline (`/dashboard`, `/timeline`)**: Track project and sprint metrics with summary cards, status distribution pie charts, sprint burndown charts, and timeline views.
- **Profile & Role-Based Access (`/profile`, `/users`)**: Manage user profile and security settings; admin users can manage user accounts/roles, projects, sprints, and issue deletion.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, TanStack Router, Ant Design, Tailwind CSS, Recharts, ApexCharts, SVAR React Gantt, `@dnd-kit`
- **Backend**: Express 5, TypeScript (`tsx`), MongoDB with Mongoose, JWT (`jsonwebtoken`), `bcrypt`, Nodemailer

## Project Structure

```text
src/
├── router.tsx              # TanStack Router setup
├── routeTree.gen.ts        # Auto-generated route tree
├── routes/
│   ├── _auth/              # Public auth routes (signin, signup, forgotPassword)
│   └── _protected/         # Authenticated routes (board, dashboard, issues, timeline, profile, users, ticketdetails)
├── ui/
│   ├── api/                # Fetch client & endpoint wrappers (points to http://localhost:3000/api)
│   ├── components/         # Forms, filters, layout, issue cards, user management
│   ├── context/            # AuthContext provider
│   ├── hooks/              # Data, board, issue, OTP, and user hooks
│   ├── pages/              # Auth, Kanban home, dashboard/charts, profile, ticket details
│   ├── types/              # Shared TypeScript interfaces
│   └── utils/              # Filtering, status, ID, and formatting helpers
└── server/
    ├── server.ts           # Express app entry point (port 3000)
    ├── db/db_config.ts     # MongoDB connection (mongodb://localhost:27017/Jira-app)
    ├── middleware/         # JWT auth and admin role guards
    ├── modules/            # admin, auth, comments, issues, projects, sprints, users
    ├── seeds/              # Admin and sample issue/project/sprint seed scripts
    └── services/           # Nodemailer Gmail SMTP OTP service
```

For a detailed file-by-file breakdown, see [PROJECT_FILE_GUIDE.md](./PROJECT_FILE_GUIDE.md).

## Getting Started

### Prerequisites

- Node.js & npm
- MongoDB running locally on `mongodb://localhost:27017/Jira-app`

### 1. Install Dependencies

Install frontend dependencies from the repository root, and backend dependencies inside `src/server`:

```bash
npm install
cd src/server && npm install
```

### 2. Configure Environment Variables

Create `src/server/.env` with the following variables:

```env
JWT_SECRET=your_jwt_secret
EMAIL_USERNAME=your_gmail_address
EMAIL_PASSWORD=your_gmail_app_password
```

> `EMAIL_USERNAME` and `EMAIL_PASSWORD` are used by `src/server/services/nodemailer.ts` (Gmail SMTP on port `465`) to send email verification and password reset OTPs.

### 3. Seed the Database (Optional)

From `src/server`:

```bash
npm run seedadmin   # Seeds an admin account
npm run seed        # Seeds sample projects, sprints, and issues
```

### 4. Run the Application

Start the backend server (runs on `http://localhost:3000`):

```bash
cd src/server
npm run dev
```

In a separate terminal at the repository root, start the frontend Vite dev server:

```bash
npm run dev
```

## Available Scripts

### Root (Frontend)

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build |

### `src/server` (Backend)

| Command | Description |
| --- | --- |
| `npm run dev` | Start Express server with `tsx watch server.ts` |
| `npm run seedadmin` | Run `seeds/admin.seeds.ts` |
| `npm run seed` | Run `seeds/issue.seed.ts` |

## API Overview

All endpoints are served under `http://localhost:3000/api`:

| Prefix | Endpoints | Access |
| --- | --- | --- |
| `/api/auth` | `POST /signup`, `POST /signin`, `POST /forgot-password`, `POST /verify-forgot-otp`, `POST /reset-password`, `PUT /changepass` | Public (`/changepass` requires auth) |
| `/api` | `POST /sendotp`, `POST /verifyotp` | Public |
| `/api/users` | `GET /me`, `PUT /me` | Authenticated |
| `/api/users` | `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` | Admin |
| `/api/project` | `GET /` (auth), `POST /` (admin), `DELETE /:id` (admin) | Authenticated / Admin |
| `/api/sprint` | `GET /` (auth), `GET /:id`, `GET /:id/issues`, `POST /`, `PUT /:id`, `DELETE /:id` | Authenticated / Admin |
| `/api/issues` | `GET /search`, `GET /:id`, `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` (admin) | Authenticated / Admin |
| `/api/issues/:id/comments` | `GET /`, `POST /` | Authenticated |
